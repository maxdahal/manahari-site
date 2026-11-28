"""Natural grade for the About hero so it sits in the site's paper & forest palette.
usage: python grade-hero.py <src> <out>"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
src, out = sys.argv[1:3]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)/255
H, W, _ = im.shape
s = W/2400
r, g, b = im[..., 0], im[..., 1], im[..., 2]
mx, mn = im.max(2), im.min(2)
lum = (im*[0.2126, 0.7152, 0.0722]).sum(2)

# foliage: green leads red and blue. Mute it and lean it toward sage #6F7D5C
green = np.clip((g - np.maximum(r, b))*7, 0, 1)
green = gaussian_filter(green, 1.5*s)[..., None]
sage = np.array([0.435, 0.490, 0.361])
gl = lum[..., None]
im = im*(1-0.45*green) + (gl/0.47*sage)*0.45*green

# skin protection: warm, moderately saturated pixels keep their colour
skin = np.clip(((r - g) - 0.06)*6, 0, 1)*np.clip((g - b + 0.02)*6, 0, 1)
skin = gaussian_filter(skin, 1.0*s)[..., None]

# gentle overall desaturation, less on skin and the blue shirt
lum = (im*[0.2126, 0.7152, 0.0722]).sum(2, keepdims=True)
sat = 0.86 + 0.12*skin
im = lum + (im - lum)*sat

# tone: roll off the bright window, lift blacks toward evergreen #101D16
x = np.clip(im, 0, 1)
shoulder = 0.80
x = np.where(x > shoulder, shoulder + (1-shoulder)*np.tanh((x-shoulder)/(1-shoulder)*0.9)/np.tanh(0.9)*0.93, x)
floor = np.array([16, 29, 22])/255*0.75
x = floor + x*(1-floor)

# split tone: cream highlights #F8F5EA, faint forest in the shadows
L = (x*[0.2126, 0.7152, 0.0722]).sum(2, keepdims=True)
hi = np.clip((L-0.55)/0.45, 0, 1)
lo = np.clip((0.35-L)/0.35, 0, 1)
x = x + hi*0.07*(np.array([0.973, 0.961, 0.918]) - 0.95)*4
x = x*np.array([1.012, 1.0, 0.975])     # faint overall warmth to match the cream page
x = x + lo*0.015*(np.array([0.30, 0.45, 0.34]) - 0.36)

# a touch of midtone contrast so it doesn't look flat after the lift
x = x + 0.035*np.sin(2*np.pi*(x-0.25))*(x > 0.1)*(x < 0.9)*0.5

# fine grain, like the page's paper texture
rng = np.random.default_rng(7)
x = x + rng.normal(0, 0.006, (H, W))[..., None]
x = np.clip(x, 0, 1)
Image.fromarray((x*255+0.5).astype(np.uint8)).save(out, quality=86, method=6)
