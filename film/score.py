import numpy as np,wave
sr=48000
mix=np.zeros((28*sr,2))
rng=np.random.default_rng(17)
def add(s,x,p=0):
 i=int(s*sr); x=x[:len(mix)-i]
 mix[i:i+len(x)]+=x[:,None]*np.array([1-p,1+p])
def time(d):return np.arange(int(d*sr))/sr
def sin(x):return np.sin(2*np.pi*x)
def note(s,n,d,v,p=0,bass=False):
 t=time(d);f=440*2**((n-69)/12);x=t*f
 a=(1-np.exp(-t*330))*np.exp(-t*(3 if bass else 5)/d)
 y=(sin(x)+.29*sin(2*x)+.15*sin(x*3.003)+.068*sin(x*5))
 add(s,v*a*y,p)
 if not bass and s<27:add(s+.375,v*a*y*.23,-p)
def noise(s,d,v,p=0):
 t=time(d);h=np.diff(rng.normal(size=len(t)+1))
 add(s,h*v*np.exp(-7*t/d),p)
for i in range(14):
 s=i*2;r=[38,34,41,36][i%4]
 for k in ([0,1,2,3] if i not in [1,5,11,13] else [0,1]):
  u=s+k*.5;t=time(.43)
  add(u,.69*sin(49*t+3.4*(1-np.exp(-t*45)))*np.exp(-11*t))
  if k%2:
   noise(u,.31,.13);noise(u+.014,.14,.09)
   add(u,.16*sin(t*188)*np.exp(-31*t))
 if i==13:continue
 for k in range(8):noise(s+k*.25+.008,.07 if k%2==0 else .16,.025 if k%2==0 else .046,.32*(-1)**k)
 for k in [0,.375,.75,1.25,1.625]:note(s+k,r-12 if k!=1.625 else r,.34,.39,bass=True)
 for n in [[65,69,72,76],[65,69,72,74],[64,69,72,79],[64,67,74,76]][i%4]:
  note(s+.19,n,1.75,.055,rng.uniform(-.55,.55))
 for j,n in enumerate([[81,84,88,81],[77,81,84,79],[88,84,81,84],[79,76,74,72]][i%4]):
  if i%3!=1 or j<2:note(s+[.25,.625,1.125,1.75][j],n,.48,.115,.32*(-1)**j)
for s in [2,4,6,9,12,15,18,21,23,24,25]:
 t=time(.62);e=np.exp(-abs(t-.42)*12);z=np.cumsum(1+t*12)
 add(s-.42,e*(.15*sin(z*.0013)+.08*np.convolve(rng.normal(size=len(t)),np.ones(7)/4,'same')),.26)
for s in [4.42+k*.047 for k in range(26)]+[7,7.5,8,10,11,13,14,16,17,19,20,22]:
 noise(s,.045,.085);note(s,92,.045,.065)
for s in [8.25,11.35,14.35,20.25,25.5]:
 for k,n in enumerate([81,88,93]):note(s+.09*k,n,.65,.14)
for n in [50,57,65,69,76,81]:note(26,n,2,.1)
mix[-48000:]*=np.linspace(1,0,48000)[:,None]
with wave.open('film/music.wav','wb') as w:
 w.setparams((2,2,sr,0,'NONE',''));w.writeframes((np.tanh(mix*1.32)*29600).astype('<i2').tobytes())
