#!/usr/bin/env python3
"""Prueba visual y auditoría de una composición HTML o SVG.

Uso:
  python prueba_visual.py pieza.html                 # pantalla, 1280 px de ancho
  python prueba_visual.py pieza.html --ancho 1080 --alto 1350   # cartel o lámina de tamaño fijo
  python prueba_visual.py pieza.html --sin-estrecha  # omite la prueba a 320 px (piezas de tamaño fijo)

Escribe junto a la pieza, en la carpeta <nombre>-prueba/:
  final.png       la pieza al tamaño de uso
  miniatura.png   la pieza reducida a una cuarta parte: ¿qué palabras sobreviven?
  sello.png       la pieza a 160 px de ancho, como en una lista del teléfono: ¿se reconoce?
  entornada.png   la pieza desenfocada, como al entrecerrar los ojos: ¿qué masas dominan?
  estrecha.png    la pieza a 320 px CSS de ancho (salvo --sin-estrecha)
e imprime un informe con lo que una máquina puede medir:
  · familia que de verdad se dibujó en cada bloque y caracteres sin glifo en las fuentes del skill
  · caracteres por renglón e interlineado de cada párrafo
  · contraste de cada texto sobre fondo liso (los que van sobre imagen se listan para revisarlos a ojo)
  · negrita o cursiva sintéticas, interletrado en minúsculas, justificación en columna angosta
  · desbordes a 320 px y con el espaciado de usuario de WCAG 1.4.12

El informe da síntomas, no veredictos: léelo y mira las imágenes antes de decidir.
Requiere playwright (pip install playwright && playwright install chromium) y Pillow.
"""
import argparse, json, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent

JS = r"""
() => {
  const lum = c => { const v=c.map(x=>x/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  const rgba = s => { const m=s.match(/[\d.]+/g); return m?m.map(Number):[0,0,0,0]; };
  const visible = el => { const r=el.getBoundingClientRect(), cs=getComputedStyle(el); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&cs.opacity!=='0'; };
  const fondo = el => { let img=false;
    for(let e=el;e;e=e.parentElement){ const cs=getComputedStyle(e);
      if(cs.backgroundImage&&cs.backgroundImage!=='none') img=true;
      const c=rgba(cs.backgroundColor); if(c.length<4||c[3]>=0.99) { if(c.length>=3&&(c.length<4||c[3]>0)) return {c:c.slice(0,3),img}; }
      else if(c[3]>0) img=true; }
    return {c:[255,255,255],img}; };
  const bloques=[], vistos=new Set();
  const walker=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT);
  let n;
  while(n=walker.nextNode()){
    const t=n.nodeValue.replace(/\s+/g,' ').trim(); if(!t) continue;
    const el=n.parentElement; if(!el||vistos.has(el)||!visible(el)) continue;
    if(['SCRIPT','STYLE','TITLE'].includes(el.tagName)) continue;
    vistos.add(el);
    const cs=getComputedStyle(el), texto=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
    const propio=Array.from(el.childNodes).filter(x=>x.nodeType===3).map(x=>x.nodeValue).join('');
    const size=parseFloat(cs.fontSize), lh=cs.lineHeight==='normal'?null:parseFloat(cs.lineHeight)/size;
    const range=document.createRange(); range.selectNodeContents(el);
    const tops=new Set(Array.from(range.getClientRects()).filter(r=>r.width>1).map(r=>Math.round(r.top/3)));
    const f=fondo(el), color=rgba(cs.color).slice(0,3);
    const l1=lum(color), l2=lum(f.c), ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
    const fams=cs.fontFamily.split(',').map(s=>s.trim().replace(/^["']|["']$/g,''));
    bloques.push({tag:el.tagName.toLowerCase(), cls:(el.getAttribute('class')||'').split(' ')[0], texto:texto.slice(0,60), n:texto.length, propio,
      familias:fams, peso:+cs.fontWeight||400, estilo:cs.fontStyle, size, lh, lineas:tops.size||1,
      align:cs.textAlign, ls:cs.letterSpacing==='normal'?0:parseFloat(cs.letterSpacing)/size, tt:cs.textTransform,
      ancho:el.getBoundingClientRect().width, ratio, sobreImagen:f.img, sombra:cs.textShadow!=='none',
      hyphens:cs.hyphens, enP:!!el.closest('p,li,blockquote,dd,figcaption')});
  }
  const cargadas=Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>({familia:f.family.replace(/^["']|["']$/g,''),peso:f.weight,estilo:f.style}));
  const desborde=document.documentElement.scrollWidth>document.documentElement.clientWidth+1;
  const cortados=Array.from(document.querySelectorAll('body *')).filter(e=>{ if(!visible(e)) return false; const cs=getComputedStyle(e);
      return (cs.overflow==='hidden'||cs.overflowY==='hidden'||cs.overflowX==='hidden')&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)&&e.innerText&&e.innerText.trim(); })
    .map(e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')).slice(0,8);
  return {bloques,cargadas,desborde,cortados,lang:document.documentElement.getAttribute('lang'),
    h:Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).filter(visible).map(e=>+e.tagName[1])};
}
"""

ESPACIADO_WCAG = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pieza")
    ap.add_argument("--ancho", type=int, default=1280)
    ap.add_argument("--alto", type=int, default=0, help="Alto fijo (cartel, diapositiva). Sin él se captura la página entera")
    ap.add_argument("--sin-estrecha", action="store_true")
    a = ap.parse_args()
    try:
        from playwright.sync_api import sync_playwright
        from PIL import Image, ImageFilter
    except ImportError as e:
        sys.exit(f"Falta una dependencia ({e.name}). Sin ella no hay prueba automática: abre la pieza y aplica a ojo la revisión de SKILL.md.")

    pieza = Path(a.pieza).resolve()
    out = pieza.parent / f"{pieza.stem}-prueba"
    out.mkdir(exist_ok=True)
    man = json.loads((RAIZ / "assets/fonts/manifest.json").read_text(encoding="utf-8"))
    cortes = {}
    for m in man:
        cortes.setdefault(m["familia"], []).append(m)

    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": a.ancho, "height": a.alto or 900})
        pg.goto(pieza.as_uri()); pg.wait_for_timeout(400)
        pg.evaluate("document.fonts.ready")
        full = not a.alto
        pg.screenshot(path=str(out / "final.png"), full_page=full)
        d = pg.evaluate(JS)
        estrecha = espaciado = None
        if not a.sin_estrecha:
            pg.set_viewport_size({"width": 320, "height": 640}); pg.wait_for_timeout(200)
            pg.screenshot(path=str(out / "estrecha.png"), full_page=True)
            estrecha = pg.evaluate(JS)
            pg.set_viewport_size({"width": a.ancho, "height": a.alto or 900})
            pg.add_style_tag(content=ESPACIADO_WCAG); pg.wait_for_timeout(200)
            espaciado = pg.evaluate(JS)
        b.close()

    im = Image.open(out / "final.png").convert("RGB")
    w, h = im.size
    im.resize((max(1, w // 4), max(1, h // 4)), Image.LANCZOS).save(out / "miniatura.png")
    im.resize((160, max(1, round(h * 160 / w))), Image.LANCZOS).save(out / "sello.png")
    im.filter(ImageFilter.GaussianBlur(radius=max(4, w // 160))).save(out / "entornada.png")

    avisos, notas = [], []
    genericas = {"serif", "sans-serif", "monospace", "cursive", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace"}
    cargadas = {(c["familia"], str(c["peso"]), c["estilo"]) for c in d["cargadas"]}
    fams_cargadas = {c[0] for c in cargadas}
    usadas = {}
    for bl in d["bloques"]:
        fam = bl["familias"][0] if bl["familias"] else "?"
        usadas.setdefault(fam, 0); usadas[fam] += bl["n"]
        quien = f"<{bl['tag']}{'.' + bl['cls'] if bl['cls'] else ''}> «{bl['texto'][:40]}»"
        if fam not in genericas and fam not in fams_cargadas:
            avisos.append(f"FUENTE NO CARGADA · {quien}: pide «{fam}», pero no está incrustada; el navegador dibuja un sustituto.")
        if fam in cortes:
            ok = [m for m in cortes[fam] if (m["estilo"] == "italic") == (bl["estilo"] == "italic")]
            if not ok:
                avisos.append(f"CURSIVA SINTÉTICA · {quien}: «{fam}» no trae cursiva en el skill. Cambia de recurso o de familia.")
            elif min(abs(m["peso"] - bl["peso"]) for m in ok) >= 200:
                avisos.append(f"PESO SINTÉTICO · {quien}: «{fam}» no trae peso {bl['peso']} (hay {sorted(m['peso'] for m in ok)}).")
            cob = set(cortes[fam][0]["cobertura"]) | {" ", " ", " ", " "}
            falta = sorted({c for c in bl["propio"] if not c.isspace() and c not in cob})
            if falta:
                avisos.append(f"GLIFO AUSENTE · {quien}: «{fam}» no tiene {' '.join(falta)}; esas letras saldrán en otra fuente y pueden alterar la línea.")
        grande = bl["size"] >= 24 or (bl["size"] >= 18.66 and bl["peso"] >= 700)
        if bl["sobreImagen"]:
            notas.append(f"SOBRE IMAGEN · {quien}: mide a ojo el contraste en la peor zona del fondo (final.png) y repítelo con el recorte del teléfono.")
        elif bl["ratio"] < (3 if grande else 4.5):
            avisos.append(f"CONTRASTE · {quien}: {bl['ratio']:.2f} a 1 ({bl['size']:.0f} px, peso {bl['peso']}); el mínimo AA es {'3' if grande else '4,5'} a 1.")
        if bl["enP"] and bl["n"] >= 140 and bl["lineas"] >= 3:
            cpl = bl["n"] / bl["lineas"]
            if cpl > 90 or cpl < 35:
                avisos.append(f"MEDIDA · {quien}: unos {cpl:.0f} caracteres por renglón (parte de 66; margen orientativo 45-90).")
            if bl["lh"] is None or bl["lh"] < 1.35:
                avisos.append(f"INTERLINEADO · {quien}: {'normal' if bl['lh'] is None else f'{bl['lh']:.2f}'} en prosa larga; parte de 1,5 y comprueba las tildes.")
            if bl["align"] == "justify" and (cpl < 50 or bl["hyphens"] == "none" or not d["lang"]):
                avisos.append(f"JUSTIFICACIÓN · {quien}: columna de {cpl:.0f} caracteres{', sin partición' if bl['hyphens'] == 'none' else ''}{', sin lang' if not d['lang'] else ''}; busca calles blancas o alinea al inicio.")
            if bl["align"] == "center":
                notas.append(f"CENTRADO · {quien}: párrafo largo centrado; cada renglón empieza en un sitio distinto.")
        if abs(bl["ls"]) > 0.03 and bl["tt"] != "uppercase" and bl["propio"].strip() and not bl["propio"].strip().isupper() and bl["n"] > 25:
            avisos.append(f"INTERLETRADO · {quien}: {bl['ls']:+.3f} em en minúsculas; la prosa parte del espaciado de la familia.")
        if fam in ("Allura",) and abs(bl["ls"]) > 0.001:
            avisos.append(f"UNIONES ROTAS · {quien}: interletrado en una caligráfica enlazada rompe el gesto; despeja con márgenes.")
        if bl["tt"] == "uppercase" and bl["n"] > 60:
            notas.append(f"MAYÚSCULAS LARGAS · {quien}: {bl['n']} caracteres en versales; resérvalas para rótulos breves.")
    if not d["lang"]:
        avisos.append("IDIOMA · falta lang en <html>: sin él fallan la partición de palabras, las mayúsculas y el lector de pantalla.")
    hs = d["h"]
    if hs and any(b2 - a2 > 1 for a2, b2 in zip(hs, hs[1:])):
        notas.append(f"ENCABEZADOS · niveles {hs}: hay saltos; elige el nivel por la relación entre secciones y ajusta la apariencia aparte.")
    if len([f for f in usadas if f not in genericas]) > 2:
        notas.append(f"FAMILIAS · se usan {len(usadas)} ({', '.join(usadas)}): cada una debe resolver un trabajo que puedas nombrar.")
    if estrecha:
        if estrecha["desborde"]:
            avisos.append("320 PX · la página se desborda en horizontal: hay que poder leer desplazándose en una sola dirección.")
        chicos = [bl for bl in estrecha["bloques"] if bl["enP"] and bl["n"] >= 140 and bl["size"] < 16]
        if chicos:
            avisos.append(f"320 PX · {len(chicos)} párrafos bajan de 16 px en pantalla estrecha (el menor, {min(b2['size'] for b2 in chicos):.0f} px): en el teléfono se encogen títulos y márgenes, no el cuerpo de lectura.")
        enanos = [bl for bl in estrecha["bloques"] if bl["size"] < 12]
        if enanos:
            avisos.append(f"320 PX · {len(enanos)} textos por debajo de 12 px, p. ej. «{enanos[0]['texto'][:30]}».")
        if estrecha["cortados"]:
            avisos.append(f"320 PX · texto recortado en {', '.join(estrecha['cortados'])}.")
    if espaciado and (espaciado["cortados"] or espaciado["desborde"]):
        avisos.append(f"ESPACIADO DE USUARIO · con interlínea 1,5, letras 0,12 em y palabras 0,16 em se recorta o desborda {', '.join(espaciado['cortados']) or 'la página'}; revisa alturas fijas.")

    print(f"Pieza: {pieza.name} · {a.ancho}{'×' + str(a.alto) if a.alto else ''} px · imágenes en {out}/")
    print("Familias dibujadas: " + "; ".join(f"{f} ({n} caracteres)" for f, n in sorted(usadas.items(), key=lambda x: -x[1])))
    print(f"\n{len(avisos)} síntomas por corregir o justificar:")
    for x in avisos: print("  - " + x)
    print(f"\n{len(notas)} cosas que solo se deciden mirando:")
    for x in notas: print("  - " + x)
    print("\nAhora abre miniatura.png, sello.png y entornada.png: nombra qué se lee primero y comprueba que sea lo que el lector vino a buscar.")


if __name__ == "__main__":
    main()
