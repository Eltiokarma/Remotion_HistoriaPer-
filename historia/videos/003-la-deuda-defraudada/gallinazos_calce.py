"""Calce de la litografia de 1855 sobre la readaptacion. Uso: python3 -I gallinazos_calce.py ORIGINAL READAPT_1080 SALIDA.json MEZCLA.jpg"""
import cv2, numpy as np, sys
O = cv2.imread(sys.argv[1]); D = cv2.imread(sys.argv[2])
A = cv2.cvtColor(O, cv2.COLOR_BGR2GRAY); B = cv2.cvtColor(D, cv2.COLOR_BGR2GRAY)
A2 = cv2.resize(A, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
sift = cv2.SIFT_create(10000)
ka, da = sift.detectAndCompute(A2, None); kb, db = sift.detectAndCompute(B, None)
good = [x for x, y in cv2.BFMatcher().knnMatch(da, db, k=2) if x.distance < 0.8 * y.distance]
pa = np.float32([ka[g.queryIdx].pt for g in good]) / 2; pb = np.float32([kb[g.trainIdx].pt for g in good])
best=None
for seed in range(20):
    cv2.setRNGSeed(seed)
    M, inl = cv2.estimateAffinePartial2D(pa, pb, method=cv2.RANSAC, ransacReprojThreshold=8, maxIters=50000, confidence=0.999)
    n=int(inl.sum())
    if best is None or n>best[1]: best=(M,n)
M,n=best
# refinamiento ECC sobre bordes suavizados
Ab = cv2.GaussianBlur(255-A,(0,0),2).astype(np.float32)/255
Bb = cv2.GaussianBlur(255-B,(0,0),3*2).astype(np.float32)/255
Bs = cv2.resize(cv2.GaussianBlur(255-B,(0,0),3).astype(np.float32)/255, None, fx=1/3.0, fy=1/3.0)
# ECC en espacio del original: busca W tal que B(W(x)) ~ A(x); escala B al tamano aproximado
Mi = cv2.invertAffineTransform(M)
Bw = cv2.warpAffine(cv2.GaussianBlur(255-B,(0,0),3).astype(np.float32)/255, Mi, (A.shape[1], A.shape[0]))
W = np.eye(2,3,dtype=np.float32)
try:
    cc, W = cv2.findTransformECC(Ab, Bw, W, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT, 200, 1e-6), None, 5)
    print("ecc", cc, file=sys.stderr)
    # B(Mi^-1 ... ) : punto x del original -> W x en Bw -> M (W x) en D
    Wf = np.vstack([W,[0,0,1]]); Mf = np.vstack([M,[0,0,1]])
    M2 = (Mf @ Wf)[:2]
except cv2.error as e:
    print("ecc fallo", e, file=sys.stderr); M2 = M
s=np.hypot(M2[0,0],M2[1,0]); print(n, M2.tolist(), np.degrees(np.arctan2(M2[1,0],M2[0,0])), s, file=sys.stderr)
import json; json.dump({"M": M2.tolist()}, open(sys.argv[3], "w"), indent=1)
wa = cv2.warpAffine(O, M2, (D.shape[1], D.shape[0]))
mix = cv2.addWeighted(wa, 0.5, D, 0.5, 0)
cv2.imwrite(sys.argv[4], mix)
