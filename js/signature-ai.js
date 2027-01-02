/* Signature AI — assistant de voyage propulsé par l'API OpenAI.
   Configurez STM_AI_ENDPOINT avec l'URL de votre Cloudflare Worker avant publication. */
(function () {
  'use strict';

  var ENDPOINT = 'https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev/chat';
  var HISTORY_LIMIT = 10;
  var history = [];
  var isOpen = false;
  var isSending = false;

  var welcome = "Bonjour ! 👋 Je suis Signature AI, votre assistant de voyage. Je peux vous aider à découvrir Madagascar, choisir une destination ou préparer un circuit. Que souhaitez-vous organiser ?";

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'className') node.className = attrs[key];
      else if (key === 'text') node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addStyles() {
    if (document.getElementById('signature-ai-css')) return;
    var link = el('link', { id: 'signature-ai-css', rel: 'stylesheet', href: 'css/signature-ai.css' });
    document.head.appendChild(link);
  }

  function addMessage(role, text) {
    var list = document.getElementById('stm-ai-messages');
    if (!list) return;
    var item = el('div', { className: 'stm-ai-message stm-ai-message--' + role });
    var bubble = el('div', { className: 'stm-ai-bubble' });
    bubble.textContent = text;
    item.appendChild(bubble);
    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
    return item;
  }

  function setBusy(busy) {
    isSending = busy;
    var send = document.getElementById('stm-ai-send');
    var input = document.getElementById('stm-ai-input');
    if (send) send.disabled = busy;
    if (input) input.disabled = busy;
    if (send) send.textContent = busy ? '…' : '➤';
  }

  function sendMessage() {
    var input = document.getElementById('stm-ai-input');
    if (!input || isSending) return;
    var message = input.value.trim();
    if (!message) return;
    if (ENDPOINT.indexOf('YOUR-WORKER-NAME') !== -1) {
      addMessage('assistant', 'Signature AI n’est pas encore connecté. L’administrateur doit d’abord configurer le serveur sécurisé OpenAI.');
      return;
    }

    addMessage('user', message);
    history.push({ role: 'user', content: message });
    history = history.slice(-HISTORY_LIMIT);
    input.value = '';
    setBusy(true);
    var pending = addMessage('assistant', 'Je réfléchis…');
    pending.classList.add('stm-ai-message--pending');

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var answer = data.reply || 'Je n’ai pas réussi à préparer une réponse. Réessayez.';
        pending.querySelector('.stm-ai-bubble').textContent = answer;
        pending.classList.remove('stm-ai-message--pending');
        history.push({ role: 'assistant', content: answer });
        history = history.slice(-HISTORY_LIMIT);
      })
      .catch(function () {
        pending.querySelector('.stm-ai-bubble').textContent = 'Désolé, le service est momentanément indisponible. Vous pouvez nous contacter via WhatsApp ou notre page Contact.';
        pending.classList.remove('stm-ai-message--pending');
      })
      .finally(function () { setBusy(false); input.focus(); });
  }

  function buildWidget() {
    if (document.getElementById('stm-ai-widget')) return;
    var widget = el('div', { id: 'stm-ai-widget', className: 'stm-ai-widget' });
    var panel = el('section', { id: 'stm-ai-panel', className: 'stm-ai-panel', 'aria-label': 'Assistant Signature AI', hidden: '' });
    var header = el('header', { className: 'stm-ai-header' });
    var identity = el('div', { className: 'stm-ai-identity' });
    var avatar = el('div', { className: 'stm-ai-avatar', text: 'S' });
    var titleWrap = el('div', { className: 'stm-ai-title-wrap' });
    titleWrap.appendChild(el('strong', {}, 'Signature AI'));
    titleWrap.appendChild(el('span', { className: 'stm-ai-status', text: 'Assistant de voyage' }));
    identity.appendChild(avatar); identity.appendChild(titleWrap);
    var close = el('button', { type: 'button', className: 'stm-ai-close', 'aria-label': 'Fermer le chat', text: '×' });
    close.addEventListener('click', togglePanel);
    header.appendChild(identity); header.appendChild(close);

    var messages = el('div', { id: 'stm-ai-messages', className: 'stm-ai-messages', 'aria-live': 'polite' });
    var form = el('form', { className: 'stm-ai-form' });
    var input = el('input', { id: 'stm-ai-input', type: 'text', maxlength: '1200', autocomplete: 'off', placeholder: 'Posez votre question…', 'aria-label': 'Votre message' });
    var send = el('button', { id: 'stm-ai-send', type: 'submit', 'aria-label': 'Envoyer le message', text: '➤' });
    form.addEventListener('submit', function (event) { event.preventDefault(); sendMessage(); });
    form.appendChild(input); form.appendChild(send);
    var disclaimer = el('p', { className: 'stm-ai-disclaimer', text: 'Les réponses sont générées par IA. Confirmez les tarifs et disponibilités auprès de notre équipe.' });
    panel.appendChild(header); panel.appendChild(messages); panel.appendChild(form); panel.appendChild(disclaimer);

    var launcher = el('button', { type: 'button', id: 'stm-ai-launcher', className: 'stm-ai-launcher', 'aria-label': 'Ouvrir Signature AI' });
    launcher.innerHTML = '<span class="stm-ai-launcher-icon" aria-hidden="true">✦</span><span>Besoin d’aide ?</span>';
    launcher.addEventListener('click', togglePanel);
    widget.appendChild(panel); widget.appendChild(launcher);
    document.body.appendChild(widget);
    addMessage('assistant', welcome);
  }

  function togglePanel() {
    var panel = document.getElementById('stm-ai-panel');
    var launcher = document.getElementById('stm-ai-launcher');
    if (!panel || !launcher) return;
    isOpen = !isOpen;
    panel.hidden = !isOpen;
    launcher.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) document.getElementById('stm-ai-input').focus();
  }

  function init() { addStyles(); buildWidget(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
