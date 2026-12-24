import torch,torch.nn as nn,torch.nn.functional as F,numpy as np
from PIL import Image
torch.set_num_threads(2)
class G(nn.Module):
  def __init__(s):
    super().__init__();b=[nn.Conv2d(3,64,3,1,1),nn.PReLU(64)]
    for _ in range(32):b+=[nn.Conv2d(64,64,3,1,1),nn.PReLU(64)]
    s.body=nn.ModuleList(b+[nn.Conv2d(64,48,3,1,1)])
  def forward(s,x):
    o=x
    for m in s.body:o=m(o)
    return F.pixel_shuffle(o,4)+F.interpolate(x,scale_factor=4,mode='nearest')
class R(nn.Module):
  def __init__(s):
    super().__init__()
    for i in range(5):setattr(s,f'conv{i+1}',nn.Conv2d(64+32*i,32 if i<4 else 64,3,1,1))
  def forward(s,x):
    f=[x]
    for i in range(4):f.append(F.leaky_relu(getattr(s,f'conv{i+1}')(torch.cat(f,1)),.2))
    return s.conv5(torch.cat(f,1))*.2+x
class RR(nn.Module):
  def __init__(s):
    super().__init__();s.rdb1,s.rdb2,s.rdb3=R(),R(),R()
  def forward(s,x):return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class X(nn.Module):
  def __init__(s):
    super().__init__();c=lambda a,b:nn.Conv2d(a,b,3,1,1)
    s.conv_first=c(3,64);s.body=nn.Sequential(*[RR() for _ in range(23)]);s.conv_body=c(64,64);s.conv_up1=c(64,64);s.conv_up2=c(64,64);s.conv_hr=c(64,64);s.conv_last=c(64,3)
  def forward(s,x):
    f=s.conv_first(x);f=f+s.conv_body(s.body(f));l=lambda t:F.leaky_relu(t,.2)
    f=l(s.conv_up1(F.interpolate(f,scale_factor=2)));f=l(s.conv_up2(F.interpolate(f,scale_factor=2)));return s.conv_last(l(s.conv_hr(f)))
def load(n):
  if n=='x':m=X();m.load_state_dict(torch.load('RealESRGAN_x4plus.pth',weights_only=True,map_location='cpu')['params_ema'])
  else:
    a=torch.load('realesr-general-x4v3.pth',weights_only=True,map_location='cpu')['params'];b=torch.load('realesr-general-wdn-x4v3.pth',weights_only=True,map_location='cpu')['params'];m=G();m.load_state_dict({k:a[k]*.5+b[k]*.5 for k in a})
  return m.eval().to(memory_format=torch.channels_last)
def run(m,im):
  x=torch.from_numpy(np.asarray(im.convert('RGB'))).permute(2,0,1)[None].float()/255
  x=F.pad(x,(8,8,8,8),mode='replicate').to(memory_format=torch.channels_last)
  with torch.inference_mode(),torch.autocast('cpu',enabled=False):y=m(x)
  y=y[0,:,32:-32,32:-32].clamp(0,1);return Image.fromarray((y*255).round().byte().permute(1,2,0).numpy())
