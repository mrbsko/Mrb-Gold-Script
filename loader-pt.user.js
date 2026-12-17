// ==UserScript==
// @name         MRB Gold PT Edition Loader
// @namespace    https://omerta.pt
// @version      11.12.42-PT1
// @description  Aparte PT-loader met GitHub updates, eigen cache en rollback.
// @author       Mrb
// @match        http://omerta.pt/*
// @match        https://omerta.pt/*
// @match        http://*.omerta.pt/*
// @match        https://*.omerta.pt/*
// @run-at       document-end
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @connect      raw.githubusercontent.com
// @connect      maker.ifttt.com
// @connect      script.google.com
// @connect      script.googleusercontent.com
// ==/UserScript==
(function () {
    'use strict';

    const LOADER_VERSION = '11.12.42-PT1';
    // Upload de actuele MRB Gold PT-versie (bijv. PT TEST8) als mrb-gold-pt.js naar deze GitHub-repository.
    const SCRIPT_URL = 'https://raw.githubusercontent.com/mrbsko/Mrb-Gold-Script/main/mrb-gold-pt.js';
    const REQUEST_TIMEOUT = 30000;
    const MIN_SCRIPT_LENGTH = 50000;
    const RUN_GUARD = '__MRB_PT_LOADER_ACTIVE__';
    const SCRIPT_GUARD = '__MRB_PT_SCRIPT_STARTED__';
    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (!/^(?:[^.]+\.)*omerta\.pt$/i.test(location.hostname)) return;

    const KEY = Object.freeze({
        currentCode: 'mrb_pt_loader_v1_current_code',
        currentHash: 'mrb_pt_loader_v1_current_hash',
        currentVersion: 'mrb_pt_loader_v1_current_version',
        currentTime: 'mrb_pt_loader_v1_current_time',
        previousCode: 'mrb_pt_loader_v1_previous_code',
        previousHash: 'mrb_pt_loader_v1_previous_hash',
        previousVersion: 'mrb_pt_loader_v1_previous_version',
        previousTime: 'mrb_pt_loader_v1_previous_time',
        lastSource: 'mrb_pt_loader_v1_last_source',
        lastError: 'mrb_pt_loader_v1_last_error',
        lastSuccess: 'mrb_pt_loader_v1_last_success'
    });
    if (pageWindow[RUN_GUARD]) {
        console.info('[MRB PT Loader] Tweede start geblokkeerd.');
        return;
    }
    pageWindow[RUN_GUARD] = true;

    function log(message, ...extra) {
        console.info(`[MRB PT Loader ${LOADER_VERSION}] ${message}`, ...extra);
    }

    function warn(message, ...extra) {
        console.warn(`[MRB PT Loader ${LOADER_VERSION}] ${message}`, ...extra);
    }
    function extractVersion(code) {
        const match = String(code || '').match(/^\/\/\s*@version\s+([^\s]+)\s*$/im);
        return match ? match[1].trim() : 'onbekend';
    }

    function simpleHash(text) {
        let hash = 2166136261;
        const source = String(text || '');
        for (let i = 0; i < source.length; i += 1) {
            hash ^= source.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (`00000000${(hash >>> 0).toString(16)}`).slice(-8);
    }
    function isValidScript(code) {
        if (typeof code !== 'string') return false;
        const text = code.trim();
        const header = text.match(/^\s*\/\/ ==UserScript==([\s\S]*?)^\/\/ ==\/UserScript==/m);
        if (!header || text.length < MIN_SCRIPT_LENGTH) return false;
        const meta = header[1];
        const targets = [...meta.matchAll(/^\/\/\s*@(?:match|include)\s+(\S+)\s*$/gm)].map(m => m[1]);
        return /^\/\/\s*@name\s+MRB Gold PT\b/im.test(meta) &&
            targets.length > 0 &&
            targets.every(url => /^https?:\/\/(?:\*\.)?omerta\.pt\/\*$/i.test(url)) &&
            !/^\s*(?:<!doctype html|<html)/i.test(text);

    }
    function exposeStatus(source, code, error = '') {
        const status = Object.freeze({
            loaderVersion: LOADER_VERSION,
            source,
            scriptVersion: extractVersion(code),
            hash: code ? simpleHash(code) : '',
            loadedAt: error ? 0 : Date.now(),
            error
        });
        pageWindow.mrbPtLoaderStatus = status;
        try {
            GM_setValue(KEY.lastSource, source);
            GM_setValue(KEY.lastError, error);
            if (!error) GM_setValue(KEY.lastSuccess, status.loadedAt);
        } catch (_) {}
    }
    function executeScript(code, source) {
        if (!isValidScript(code)) throw new Error(`Ongeldige code uit ${source}`);
        if (pageWindow[SCRIPT_GUARD]) {
            log(`MRB draait al; tweede start via ${source} geblokkeerd.`);
            return true;
        }
        pageWindow[SCRIPT_GUARD] = true;
        try {
            // Directe eval draait in dezelfde Tampermonkey-sandbox als de loader.
            // Daardoor blijven GM_* functies en normale globale scriptrelaties beschikbaar.
            eval(`${code}\n//# sourceURL=mrb-gold-pt-${source}.js`);
            exposeStatus(source, code);
            log(`MRB Gold PT ${extractVersion(code)} gestart via ${source} (${simpleHash(code)}).`);
            return true;
        } catch (error) {
            pageWindow[SCRIPT_GUARD] = false;
            exposeStatus(source, code, String(error && error.stack ? error.stack : error));
            console.error(`[MRB PT Loader ${LOADER_VERSION}] Uitvoeren via ${source} mislukt.`, error);
            return false;
        }
    }
    function readSlot(prefix) {
        return {
            code: String(GM_getValue(KEY[`${prefix}Code`], '') || ''),
            hash: String(GM_getValue(KEY[`${prefix}Hash`], '') || ''),
            version: String(GM_getValue(KEY[`${prefix}Version`], '') || ''),
            time: Number(GM_getValue(KEY[`${prefix}Time`], 0)) || 0
        };
    }
    function storeDownload(code) {
        const newHash = simpleHash(code);
        const current = readSlot('current');
        if (current.hash === newHash && isValidScript(current.code)) {
            GM_setValue(KEY.currentTime, Date.now());
            return;
        }
        if (isValidScript(current.code)) {
            GM_setValue(KEY.previousCode, current.code);
            GM_setValue(KEY.previousHash, current.hash || simpleHash(current.code));
            GM_setValue(KEY.previousVersion, current.version || extractVersion(current.code));
            GM_setValue(KEY.previousTime, current.time || Date.now());
        }
        GM_setValue(KEY.currentCode, code);
        GM_setValue(KEY.currentHash, newHash);
        GM_setValue(KEY.currentVersion, extractVersion(code));
        GM_setValue(KEY.currentTime, Date.now());
    }
    function runFallback(reason) {
        warn(reason);
        const current = readSlot('current');
        if (isValidScript(current.code) && executeScript(current.code, 'cache')) return true;
        const previous = readSlot('previous');
        if (isValidScript(previous.code) && executeScript(previous.code, 'vorige-cache')) return true;
        const message = 'MRB PT kon niet worden geladen vanaf GitHub en er is geen werkende cache beschikbaar.';
        exposeStatus('geen', '', message);
        console.error(`[MRB PT Loader ${LOADER_VERSION}] ${message}`);
        try {
            GM_notification({ title: 'MRB PT Loader', text: message, timeout: 8000 });
        } catch (_) {}
        return false;
    }
    function downloadLatest() {
        log('GitHub-versie ophalen.');
        GM_xmlhttpRequest({
            method: 'GET',
            url: `${SCRIPT_URL}?t=${Date.now()}`,
            timeout: REQUEST_TIMEOUT,
            headers: { 'Cache-Control': 'no-cache' },
            onload(response) {
                const code = String(response.responseText || '');
                if (response.status < 200 || response.status >= 300 || !isValidScript(code)) {
                    runFallback(`GitHub gaf geen geldig MRB PT-bestand terug (HTTP ${response.status}).`);
                    return;
                }
                if (executeScript(code, 'github')) storeDownload(code);
                else runFallback('De GitHub-versie gaf een runtimefout. Cache wordt geprobeerd.');
            },
            ontimeout() {
                runFallback('GitHub-verzoek liep vast. Cache wordt geprobeerd.');
            },
            onerror(error) {
                runFallback('GitHub kon niet worden bereikt. Cache wordt geprobeerd.');
                console.error('[MRB PT Loader] Netwerkfout:', error);
            }
        });
    }
    try {
        downloadLatest();
    } catch (error) {
        runFallback(`Loaderfout: ${error && error.message ? error.message : error}`);
    }
}());
