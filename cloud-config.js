/* Настройки облачных сохранений MILK & PAWS.
   Сюда вставляются ТОЛЬКО два публичных значения из Supabase:
     Project Settings → API → Project URL            -> SUPABASE_URL
     Project Settings → API → anon / publishable key -> SUPABASE_ANON_KEY
   НИКОГДА не вставляй сюда service_role / secret key.
   Пока значения пустые, игра работает как раньше, а раздел «Облачное сохранение» пишет «не настроено».
   После правки запусти:  python3 build.py */
window.MP_CLOUD_CONFIG = {
  SUPABASE_URL: 'https://izkkydirywgflgahwiwd.supabase.co',        // например: 'https://abcdefghijkl.supabase.co'
  SUPABASE_ANON_KEY: 'sb_publishable_oMIDqfWnHc-F4tur39abWg_7_J8Ds0-'    // длинная строка 'eyJ…' или 'sb_publishable_…'
};
