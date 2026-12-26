# Soundtrack: two music tracks, laid end to end. Part 2 starts at J (see main.js).
import numpy as np
from scipy.io import wavfile
J=168.25; FIN=240.45
sr,a=wavfile.read('/root/w/trk/a.wav'); _,b=wavfile.read('/root/w/trk/b.wav'); a=a.astype(np.float32)/32768; b=b.astype(np.float32)/32768
N=int(FIN*sr); y=np.zeros((N,2),np.float32); ca=int((J+.45)*sr); a=a[:ca].copy(); f=int(.4*sr); a[-f:]*=np.linspace(1,0,f)[:len(a[-f:]),None]
y[:len(a)]+=a; i=int(J*sr); b=b[:N-i]; y[i:i+len(b)]+=b
wavfile.write('/root/w/out/tracks.wav',sr,(np.clip(y*.79,-1,1)*32767).astype(np.int16))
