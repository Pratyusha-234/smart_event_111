import zipfile
from xml.etree.ElementTree import XML
path = "Synopsis format-1.docx"
with zipfile.ZipFile(path) as docx:
    xml = docx.read('word/document.xml')
text = XML(xml)
paragraphs = []
for para in text.iter():
    if para.tag.endswith('}p'):
        runs = []
        for child in para:
            if child.tag.endswith('}r'):
                for t in child:
                    if t.tag.endswith('}t'):
                        runs.append(t.text)
        if runs:
            paragraphs.append(''.join(runs))
print('\n'.join(paragraphs))
