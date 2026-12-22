import './styles/tokens.css';
import './styles/base.css';
import './styles/nav.css';
import './styles/bento.css';
import './styles/sections.css';
import './styles/case.css';
import glosa from './content/cases/glosa.js';
import { renderCase } from './render/case.js';
import { resolveState, persistLang } from './state.js';
import { pick } from './i18n.js';
import { initAnalytics } from './analytics.js';

const CASES = { glosa };
const root = document.getElementById('case');
const item = CASES[root.dataset.case];

function storage() {
  try { return window.localStorage; } catch { return null; }
}

let { lang } = resolveState(window.location.search, storage());

function render() {
  document.documentElement.lang = lang;
  document.title = `${pick(item.title, lang)} · Christian Espinoza`;
  document.querySelector('meta[name="description"]').setAttribute('content', pick(item.description, lang));
  root.replaceChildren(renderCase(item, lang, { onLang: () => {
    lang = lang === 'es' ? 'en' : 'es';
    persistLang(storage(), lang);
    window.history.replaceState(null, '', lang === 'es' ? window.location.pathname : '?lang=en');
    render();
    root.querySelector('[data-action="toggle-lang"]').focus();
  } }));
}

render();
initAnalytics();
