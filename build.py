#!/usr/bin/env python3
"""Сборка игры в один файл index.html.

Исходники лежат в папке src/:
  src/template.html  - HTML-оболочка (разметка, мета-теги)
  src/style.css      - все стили
  src/js/*.js        - код игры; файлы склеиваются по порядку имён (00_, 01_, ...)

Запуск:  python3 build.py
Результат: index.html (один файл: работает с телефона из мессенджера и на GitHub Pages).
"""
import glob, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read()

def cloud_config():
    """Настройки облака: файл cloud-config.js; переменные окружения MP_SUPABASE_URL / MP_SUPABASE_ANON_KEY
    (удобно для GitHub Actions) перекрывают его. Здесь только публичные значения, секретных ключей нет."""
    import json
    url = os.environ.get('MP_SUPABASE_URL', '').strip()
    key = os.environ.get('MP_SUPABASE_ANON_KEY', '').strip()
    if url or key:
        return 'window.MP_CLOUD_CONFIG=' + json.dumps({'SUPABASE_URL': url, 'SUPABASE_ANON_KEY': key}) + ';'
    p = os.path.join(ROOT, 'cloud-config.js')
    if os.path.exists(p):
        return read(p).replace('</script', '<\\/script')
    return 'window.MP_CLOUD_CONFIG={};'

def main():
    tpl = read(os.path.join(ROOT, 'src', 'template.html'))
    css = read(os.path.join(ROOT, 'src', 'style.css'))
    files = sorted(glob.glob(os.path.join(ROOT, 'src', 'js', '*.js')))
    if not files:
        sys.exit('Не найдены файлы src/js/*.js')
    js = ''.join(read(p) for p in files)
    if '{{CLOUD_CONFIG}}' not in tpl:
        sys.exit('В template.html нет маркера {{CLOUD_CONFIG}}')
    for ph in ('{{STYLE}}', '{{SCRIPT}}'):
        if tpl.count(ph) != 1:
            sys.exit('В template.html должен быть ровно один маркер ' + ph)
    out = tpl.replace('{{STYLE}}', css).replace('{{SCRIPT}}', js).replace('{{CLOUD_CONFIG}}', cloud_config())
    dst = os.path.join(ROOT, 'index.html')
    with open(dst, 'w', encoding='utf-8', newline='') as f:
        f.write(out)
    print('Готово: index.html, %d КБ, js-файлов: %d' % (len(out.encode('utf-8')) // 1024, len(files)))

if __name__ == '__main__':
    main()
