"""Bundle the offline browser preview. Run with Python, PyYAML and Pillow."""
import io, base64, json, yaml
from pathlib import Path
from PIL import Image
root=Path(__file__).parent
read=lambda name:(root/'src'/name).read_text()
def asset(pattern):
    im=Image.open(next((root/'backgrounds').glob(pattern)))
    im.thumbnail((1440,1920))
    buf=io.BytesIO()
    im.convert('RGB').save(buf,'WEBP',quality=86)
    return 'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
walls={k:list(map(asset,v)) for k,v in dict(cloud=['01-*','02-*'],pharos=['1-*','2-*']).items()}
bundle=read('page.html')+'<script>\n'+read('yaml.js')+'\n/*'+read('YAML-LICENSE')+'*/\nconst config='+json.dumps(yaml.safe_load((root/'primary.yaml').read_text()))+'\nconst icons='+read('icons.json')+'\nconst walls='+json.dumps(walls)+'\n'+read('app.js')+'\n</script>'+read('licenses.html')
assert len(bundle.encode())<10485760
(root/'index.html').write_text(bundle)
