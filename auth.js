(function () {
  var STORAGE_KEY = 'ai_game_promo_auth_v1';
  var SALT = 'ai-game-promo-2026::';
  var EXPECTED = '176d569cd4bab44517cef2881ac49ef297e0093c203ad962b9ff8b9c623c7139';

  function isUnlocked() {
    try {
      return localStorage.getItem(STORAGE_KEY) === EXPECTED;
    } catch (e) {
      return false;
    }
  }

  if (isUnlocked()) return;

  // Immediately hide page content before body renders to prevent flash
  document.documentElement.classList.add('auth-locked');
  var style = document.createElement('style');
  style.id = 'auth-gate-style';
  style.textContent =
    'html.auth-locked,html.auth-locked body{margin:0!important;padding:0!important;height:100%!important;overflow:hidden!important;background:#f6f7fb!important}' +
    'html.auth-locked body>*:not(#auth-gate){display:none!important}' +
    '#auth-gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;' +
    'font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Segoe UI",Roboto,sans-serif;' +
    'background:radial-gradient(760px 380px at 15% 10%,rgba(79,70,229,.12),transparent 60%),' +
    'radial-gradient(700px 360px at 88% 88%,rgba(14,165,233,.12),transparent 60%),#f6f7fb}' +
    '#auth-gate .ag-card{width:100%;max-width:380px;background:#fff;border:1px solid #e6e8ef;border-radius:16px;' +
    'padding:36px 32px 30px;box-shadow:0 16px 48px rgba(20,24,36,.08);text-align:center;box-sizing:border-box}' +
    '#auth-gate .ag-badge{width:48px;height:48px;margin:0 auto 16px;border-radius:12px;' +
    'background:linear-gradient(135deg,#4f46e5,#0ea5e9);display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;box-shadow:0 8px 20px rgba(79,70,229,.25)}' +
    '#auth-gate h1{margin:0 0 8px;font-size:20px;font-weight:700;color:#141824;letter-spacing:.3px}' +
    '#auth-gate p{margin:0 0 24px;font-size:14px;color:#4a5266;line-height:1.5}' +
    '#auth-gate form{display:flex;flex-direction:column;gap:12px}' +
    '#auth-gate input{width:100%;height:48px;padding:0 16px;border:1.5px solid #d5d9e4;border-radius:10px;' +
    'font-size:20px;font-weight:600;letter-spacing:8px;text-align:center;text-transform:uppercase;color:#141824;' +
    'outline:none;transition:border-color .15s,box-shadow .15s;box-sizing:border-box;background:#fafbfe}' +
    '#auth-gate input:focus{border-color:#4f46e5;background:#fff;box-shadow:0 0 0 3px rgba(79,70,229,.12)}' +
    '#auth-gate input::placeholder{letter-spacing:1px;font-size:14px;font-weight:400;text-transform:none;color:#8a91a3}' +
    '#auth-gate button{height:44px;border:0;border-radius:10px;background:linear-gradient(135deg,#4f46e5,#0ea5e9);' +
    'color:#fff;font-size:15px;font-weight:600;cursor:pointer;transition:opacity .15s,transform .1s}' +
    '#auth-gate button:hover{opacity:.94}#auth-gate button:active{transform:scale(.99)}' +
    '#auth-gate .ag-err{min-height:20px;margin-top:10px;font-size:13px;color:#dc2626}' +
    '@keyframes ag-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}' +
    '#auth-gate .ag-shake{animation:ag-shake .32s ease}';
  document.head.appendChild(style);

  // Pure-JS SHA-256 fallback (for non-secure contexts such as file://)
  function sha256Fallback(str) {
    var bytes = unescape(encodeURIComponent(str));
    var words = [];
    for (var i = 0; i < bytes.length; i++) {
      words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    }
    var bitLen = bytes.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W = new Array(64);
    function rrot(v, n) { return (v >>> n) | (v << (32 - n)); }

    for (var j = 0; j < words.length; j += 16) {
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (var t = 0; t < 64; t++) {
        if (t < 16) {
          W[t] = words[j + t] | 0;
        } else {
          var s0 = rrot(W[t - 15], 7) ^ rrot(W[t - 15], 18) ^ (W[t - 15] >>> 3);
          var s1 = rrot(W[t - 2], 17) ^ rrot(W[t - 2], 19) ^ (W[t - 2] >>> 10);
          W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
        }
        var S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
        var S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var hex = '';
    for (var k = 0; k < 8; k++) {
      hex += ('00000000' + (H[k] >>> 0).toString(16)).slice(-8);
    }
    return hex;
  }

  function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle
        .digest('SHA-256', new TextEncoder().encode(str))
        .then(function (buf) {
          return Array.prototype.map
            .call(new Uint8Array(buf), function (b) { return ('00' + b.toString(16)).slice(-2); })
            .join('');
        });
    }
    return Promise.resolve(sha256Fallback(str));
  }

  function mountGate() {
    var gate = document.createElement('div');
    gate.id = 'auth-gate';
    gate.innerHTML =
      '<div class="ag-card">' +
      '  <div class="ag-badge" aria-hidden="true">🔒</div>' +
      '  <h1>访问验证</h1>' +
      '  <p>请输入 4 位访问码以进入页面</p>' +
      '  <form id="ag-form" autocomplete="off">' +
      '    <input id="ag-input" type="text" maxlength="4" placeholder="输入访问码" autocomplete="off" autocapitalize="characters" spellcheck="false" required>' +
      '    <button type="submit">验证进入</button>' +
      '  </form>' +
      '  <div class="ag-err" id="ag-err" role="alert"></div>' +
      '</div>';

    document.body.insertBefore(gate, document.body.firstChild);

    var card = gate.querySelector('.ag-card');
    var form = gate.querySelector('#ag-form');
    var input = gate.querySelector('#ag-input');
    var err = gate.querySelector('#ag-err');
    setTimeout(function () { input.focus(); }, 30);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var val = (input.value || '').trim().toLowerCase();
      if (!val) {
        err.textContent = '请输入访问码';
        return;
      }
      sha256Hex(SALT + val).then(function (hash) {
        if (hash === EXPECTED) {
          try { localStorage.setItem(STORAGE_KEY, EXPECTED); } catch (e) {}
          document.documentElement.classList.remove('auth-locked');
          if (gate.parentNode) gate.parentNode.removeChild(gate);
          if (style.parentNode) style.parentNode.removeChild(style);
          window.dispatchEvent(new Event('resize'));
          window.dispatchEvent(new Event('scroll'));
        } else {
          err.textContent = '访问码错误，请重新输入';
          card.classList.remove('ag-shake');
          void card.offsetWidth;
          card.classList.add('ag-shake');
          input.select();
          input.focus();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountGate);
  } else {
    mountGate();
  }
})();
