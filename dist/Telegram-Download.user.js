// ==UserScript==
// @name         Telegram Download
// @namespace    https://github.com/dionesrosa
// @version      0.0.6
// @description  Contorne as restrições do Telegram para salvar conteúdo de mídia e texto; baixe em lote mídias de mensagens selecionadas.
// @author       Diones Souza
// @license      MIT
// @icon         data:image/png;base64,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
// @homepageURL  https://github.com/dionesrosa/Telegram-Download
// @supportURL   https://github.com/dionesrosa/Telegram-Download/issues
// @updateURL    https://raw.githubusercontent.com/dionesrosa/Telegram-Download/main/dist/Telegram-Download.user.js
// @downloadURL  https://raw.githubusercontent.com/dionesrosa/Telegram-Download/main/dist/Telegram-Download.user.js
// @match        *://web.telegram.org/*
// @grant        unsafeWindow
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    // Extract media from message and download to disc
    function downloadMediaFromMessage(msg) {
        var myMedia;
    
        if (msg.media) {
            // Extract the media object; simple alternative to getMediaFromMessage
            myMedia = msg.media.document || msg.media.photo;
        }
    
        if (myMedia) {
            // Download media using the built-in function; auto sets file name and extension
            unsafeWindow.appDownloadManager.downloadToDisc({media: myMedia});
        }
    }
    
    // Throttle download of multiple medias by 1 second
    function slowDown(secs, msg, btnElm, btnTxt, msgsTotal) {
        setTimeout(function () {
            btnElm.disabled = true;
            btnElm.style.opacity = 0.6;
    
            let count = btnTxt.querySelector('#count-text');
            if (!count) {
                count = document.createElement('span');
                count.id = 'count-text';
                btnTxt.appendChild(count);
            }
    
            count.textContent = ' - Baixando: ' + (secs + 1) + ' de ' + msgsTotal;
    
            downloadMediaFromMessage(msg);
        }, secs * 1000);
    }
    
    function clearSelection() {
      unsafeWindow.appImManager.chat.selection.cancelSelection();
    }
    
    // Get message object then download
    async function downloadSingleMedia(pid, mid) {
        // Get the message object based on peer and message ID
        var msg = await unsafeWindow.mtprotoMessagePort.getMessageByPeer(pid, mid);
    
        downloadMediaFromMessage(msg);
    }
    
    // Download multiple medias from selected messages
    async function downloadSelectedMedia() {
        var msgs = await unsafeWindow.appImManager.chat.selection.getSelectedMessages();
        var secs = 0;
    
        var btnElm = document.querySelector('#batch-btn');
        const btnTxt = document.querySelector(
            '.chat-input-plate-center .selection-container-count .i18n'
        );
    
        msgs.forEach(function (msg, ind) {
            // Only process messages with media
            if (msg.media && (msg.media.document || msg.media.photo)) {
                slowDown(secs, msg, btnElm, btnTxt, msgs.length);
                secs++;
            }
    
            // Reset the batch button after last download
            if (ind === msgs.length - 1) {
                setTimeout(function () {
                    btnElm.disabled = false;
                    btnElm.style.opacity = 1;
    
                    btnTxt.querySelector('#count-text').remove()
    
                    clearSelection();
                }, secs * 1000);
            }
        });
    }
    
    if (window.location.pathname.startsWith('/a/')) {
        // Redirect to the WebK version from the WebA version
        window.location.replace(window.location.href.replace('.org/a/', '.org/k/'));
    } else {
        // The root element used for watching and listening
        var colCenter = document.querySelector('#column-center');
    
        // Array of class names for media; we only add Download button if these are right clicked
        var clArray = ['photo', 'audio', 'video', 'voice-message', 'media-round', 'grouped-item', 'document-container', 'sticker'];
    
        // HTML code for the Download button
        var btnHtml = `
    <div class="btn-menu-item rp-overflow" id="down-btn">
    <span class="tgico btn-menu-item-icon"></span>
    <span class="i18n btn-menu-item-text">Fazer Download</span>
    </div>
    `;
    
        // HTML code for the batch D/L button
        var batchBtnHtml = `
    <div class="chat-input-plate-side">
    <button class="btn-icon" id="batch-btn" title="Fazer Download">
    <div class="c-ripple"></div>
    <span class="tgico button-icon"></span>
    </button>
    </div>
    `;
    
        // A flag for checking if we need to add the Download button
        var needBtn = false;
    
        // Variables for the current message and peer ID
        var curMid, curPid, observer;
    
        // Add CSS styles to allow text selection
        GM_addStyle('.no-forwards .bubbles, .bubble, .bubble-content { -webkit-user-select: text!important; -moz-user-select: text!important; user-select: text!important; }');
    
        // Unlock Ctrl+C to copy selected text
        var origListener = EventTarget.prototype.addEventListener;
        EventTarget.prototype.addEventListener = function(type) {
            if (type !== 'copy') {
                origListener.apply(this, arguments);
            }
        };
    
        colCenter.addEventListener('mouseup', function (e) {
            // Listen to the right mouse button clicks
            if (e.button === 2) {
                needBtn = false;
                // Test if the current chat has restricted content saving
                if (document.querySelector('.no-forwards')) {
                    // Find the closest element containing message and peer IDs
                    var closest = e.target.closest('[data-mid]');
                    if (closest) {
                        // Check if the element actually contains some media classes
                        if (clArray.some(function (clName) {
                            return closest.classList.contains(clName);
                        })) {
                            curMid = closest.dataset.mid;
                            curPid = closest.dataset.peerId;
                            needBtn = true;
                        }
                    }
                }
            }
        });
    
        observer = new MutationObserver(function (mutList) {
            mutList.forEach(function (mut) {
                mut.addedNodes.forEach(function (anod) {
                    // Verifica se o menu de contexto foi adicionado ao DOM.
                    if (anod.id === 'bubble-contextmenu' && needBtn) {
                        // Adiciona o botão de Download personalizado e atribua um evento de clique.
                        anod.querySelector('.btn-menu-item').insertAdjacentHTML('beforebegin', btnHtml);
                        anod.querySelector('#down-btn').addEventListener('click', function () {
                            downloadSingleMedia(curPid, curMid);
                        });
                    }
    
                    // Verifica se a janela de seleção foi adicionada ao DOM.
                    if (anod.classList && anod.classList.contains('selection-wrapper')) {
                        anod.querySelector('.selection-container').insertAdjacentHTML('beforeend', batchBtnHtml);
                        anod.querySelector('#batch-btn').addEventListener('click', function () {
                            downloadSelectedMedia();
                        });
                    }
                });
            });
        });
    
        // Observe when context menu is added to the DOM
        observer.observe(document.body, {
            subtree: true, childList: true
        });
    }
})();