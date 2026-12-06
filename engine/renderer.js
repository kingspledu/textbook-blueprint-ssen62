// ============================================================================
// TEXTBOOK BLUEPRINT — SAME-EDITION RENDERER ENGINE (Pages 055 & 056)
// Renders structured JSON (either Original or New Edition) into exact A4 layout
// ============================================================================

window.BlueprintRenderer = (function () {
  function formatBold(text, underlineWords = []) {
    let html = String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    // Convert **...** to <strong>
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    underlineWords.forEach((w) => {
      if (w) html = html.replace(w, `<u>${w}</u>`);
    });
    return html;
  }

  function renderVerticalDiv(d) {
    const stepsHtml = (d.steps || [])
      .map((st, idx) => {
        const isLine = idx % 2 === 0;
        return `<div class="tb-vdiv-step ${isLine ? 'tb-underline' : ''}">${st}</div>`;
      })
      .join('');
    return `
      <div class="tb-vdiv">
        <div class="tb-vdiv-q">${d.quotient ?? ''}</div>
        <div class="tb-vdiv-divisor">${d.divisor}</div>
        <div class="tb-vdiv-dividend">${d.dividend}</div>
        ${stepsHtml}
      </div>
    `;
  }

  function renderProblemHeader(p) {
    const diffClass = p.difficulty === 'B+' ? 'tb-badge-bplus' : 'tb-badge-b0';
    const rep = p.is_representative ? `<span class="tb-badge-rep">대표 문제</span>` : '';
    return `
      <div class="tb-problem-header">
        <span class="tb-badge-diff ${diffClass}">${p.difficulty}</span>
        <span class="tb-problem-num">${p.number}</span>
        ${rep}
      </div>
    `;
  }

  // Convert Original Master JSON into Renderer Model (same structure as sample_new_edition)
  function originalToRenderModel(master) {
    const p55 = master.pages.find((p) => p.page_number === 55);
    const p56 = master.pages.find((p) => p.page_number === 56);
    const byId = (page, id) => page.text_blocks.find((b) => b.block_id === id);

    const wrapEmphasis = (blk) => {
      let t = blk.original_text;
      (blk.emphasis_spans || []).forEach((s) => {
        t = t.replace(s, `**${s}**`);
      });
      return t;
    };

    const m55 = {
      page_id: 'PAGE_055',
      page_number: 55,
      printed_page_number: '055',
      unit_title: p55.unit_title,
      answer_ref: byId(p55, 'P055_BLK_001').original_text,
      left_problems: [
        {
          difficulty: 'B0',
          number: '207',
          is_representative: false,
          body: wrapEmphasis(byId(p55, 'P055_BLK_003')),
          answer_slot: byId(p55, 'P055_BLK_004').original_text
        },
        {
          difficulty: 'B+',
          number: '208',
          is_representative: false,
          body: wrapEmphasis(byId(p55, 'P055_BLK_006')),
          table: {
            headers: byId(p55, 'P055_BLK_007').table_data.headers,
            row: byId(p55, 'P055_BLK_007').table_data.body[0]
          },
          email_card: {
            title: '전자우편',
            to: 'minyoung@email.com',
            lines: [
              '민영아, 안녕, 나 종훈이야,',
              '나는 그동안 많이 자라서 키는 약 [   ] 피트(ft),',
              '몸무게는 약 [   ] 파운드(lb)가 되었어.',
              '집에서 학교까지의 거리는 약 [   ] 마일(mi)이라',
              '버스를 타고 다녀.',
              '너는 어떻게 지내니?'
            ],
            button: '보내기'
          }
        }
      ],
      concept_box: {
        type_code: '유형 042',
        type_title: '나누어 주고 남는 양 알아보기',
        cross_refs: ['049쪽 2-5'],
        bullet: byId(p55, 'P055_BLK_010').original_text.replace(/^•\s*/, ''),
        method1_title: '뺄셈식으로 나타내어 구하기',
        method1_eq: '10.4 - 2 - 2 - 2 - 2 - 2 = 0.4',
        method1_count: '5번',
        method1_results: ['상자 수: 5상자', '남는 양파의 무게: 0.4 kg'],
        method2_title: '세로로 나타내어 구하기',
        method2_div: { divisor: '2', dividend: '10.4', quotient: '5', product: '10', remainder: '0.4' },
        method2_results: ['상자 수: 5상자', '남는 양파의 무게: 0.4 kg']
      },
      right_problems: [
        {
          difficulty: 'B0',
          number: '209',
          is_representative: true,
          body: wrapEmphasis(byId(p55, 'P055_BLK_014')),
          answer_slot: byId(p55, 'P055_BLK_015').original_text
        },
        {
          difficulty: 'B0',
          number: '210',
          is_representative: false,
          body: wrapEmphasis(byId(p55, 'P055_BLK_017')),
          answer_slot: byId(p55, 'P055_BLK_018').original_text
        }
      ]
    };

    const m56 = {
      page_id: 'PAGE_056',
      page_number: 56,
      printed_page_number: '056',
      stage_header: byId(p56, 'P056_BLK_001').original_text,
      left_problems: [
        { difficulty: 'B0', number: '211', is_representative: false, body: wrapEmphasis(byId(p56, 'P056_BLK_003')), answer_slot: byId(p56, 'P056_BLK_004').original_text },
        { difficulty: 'B+', number: '212', is_representative: false, body: wrapEmphasis(byId(p56, 'P056_BLK_006')), answer_slot: byId(p56, 'P056_BLK_007').original_text },
        { difficulty: 'B+', number: '213', is_representative: false, body: wrapEmphasis(byId(p56, 'P056_BLK_009')), answer_slot: byId(p56, 'P056_BLK_010').original_text }
      ],
      concept_box: {
        type_code: '유형 043',
        type_title: '잘못된 계산',
        cross_refs: ['047쪽 2-3', '049쪽 2-5'],
        bullet: byId(p56, 'P056_BLK_012').original_text.replace(/^•\s*/, ''),
        wrong_div: byId(p56, 'P056_BLK_013').math_structure,
        rule: '몫의 소수점은 나누어지는 수의 옮긴 소수점의 위치에 맞추어 찍습니다.',
        correct_div: byId(p56, 'P056_BLK_014').math_structure
      },
      right_problems: [
        {
          difficulty: 'B0',
          number: '214',
          is_representative: true,
          body: wrapEmphasis(byId(p56, 'P056_BLK_016')),
          wrong_div: byId(p56, 'P056_BLK_017').math_structure.given_wrong,
          prompt_div: byId(p56, 'P056_BLK_017').math_structure.prompt_box
        },
        {
          difficulty: 'B0',
          number: '215',
          is_representative: false,
          body: wrapEmphasis(byId(p56, 'P056_BLK_019')),
          wrong_div: byId(p56, 'P056_BLK_020').math_structure.given_wrong,
          wrong_labels: byId(p56, 'P056_BLK_020').math_structure.given_wrong.labels,
          prompt_div: byId(p56, 'P056_BLK_020').math_structure.prompt_box,
          prompt_labels: ['상자 수 [          ]', '남는 귤의 무게', '[          ]']
        }
      ]
    };

    return { pages: [m55, m56] };
  }

  function renderPage55(m) {
    const p207 = m.left_problems[0];
    const p208 = m.left_problems[1];
    const cb = m.concept_box;
    const p209 = m.right_problems[0];
    const p210 = m.right_problems[1];

    const emailLines = p208.email_card.lines
      .map((l) => `<div>${l.replace(/\[\s*\]/g, '<span class="tb-inline-blank"></span>')}</div>`)
      .join('');

    return `
      <div class="tb-page-sheet tb-page-recto" data-page-id="PAGE_055">
        <div class="tb-answer-ref">${m.answer_ref}</div>
        <div class="tb-divider"></div>

        <div class="tb-col tb-col-left">
          <div class="tb-problem">
            ${renderProblemHeader(p207)}
            <div class="tb-problem-body">${formatBold(p207.body)}</div>
            <div class="tb-answer-slot">${p207.answer_slot}</div>
          </div>

          <div class="tb-problem">
            ${renderProblemHeader(p208)}
            <div class="tb-problem-body">${formatBold(p208.body)}</div>
            <table class="tb-unit-table">
              <thead><tr>${p208.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody><tr>${p208.table.row.map((c) => `<td>${c}</td>`).join('')}</tr></tbody>
            </table>
            <div class="tb-email-card">
              <div class="tb-email-topbar"><span>${p208.email_card.title}</span><span>_ ⤢ ×</span></div>
              <div class="tb-email-to">${p208.email_card.to}</div>
              <div class="tb-email-body">${emailLines}</div>
              <div class="tb-email-footer"><span class="tb-email-send-btn">${p208.email_card.button}</span></div>
            </div>
          </div>
        </div>

        <div class="tb-col tb-col-right">
          <div class="tb-concept-box">
            <div class="tb-concept-header">
              <div class="tb-concept-header-left">
                <span class="tb-type-pill">${cb.type_code}</span>
                <span class="tb-type-title">${cb.type_title}</span>
              </div>
              <div class="tb-type-ref">${cb.cross_refs.join('<br>')}</div>
            </div>
            <div class="tb-concept-body">
              <div>• ${cb.bullet}</div>
              <div class="tb-method-row">
                <div>➜ <span class="tb-method-pill">방법 1</span> ${cb.method1_title}</div>
                <div style="text-align:center;margin:1.5mm 0;">
                  <span class="tb-pink-num">${cb.method1_eq}</span>
                  <div style="font-size:7.5pt;color:#6b5b7b;">(${cb.method1_count})</div>
                </div>
                <div style="padding-left:10mm;font-size:8.4pt;">
                  → ${cb.method1_results.join(' / ')}
                </div>
              </div>
              <div class="tb-method-row">
                <div><span class="tb-method-pill">방법 2</span> ${cb.method2_title}</div>
                <div class="tb-calc-flex">
                  ${renderVerticalDiv({
                    divisor: cb.method2_div.divisor,
                    dividend: cb.method2_div.dividend,
                    quotient: cb.method2_div.quotient,
                    steps: [cb.method2_div.product, cb.method2_div.remainder]
                  })}
                  <div style="font-size:8.4pt;line-height:1.5;">
                    → ${cb.method2_results[0]}<br>&nbsp;&nbsp;&nbsp;${cb.method2_results[1]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="tb-problem">
            ${renderProblemHeader(p209)}
            <div class="tb-problem-body">${formatBold(p209.body)}</div>
            <div class="tb-answer-slot">${p209.answer_slot}</div>
          </div>

          <div class="tb-problem" style="margin-top: 26mm;">
            ${renderProblemHeader(p210)}
            <div class="tb-problem-body">${formatBold(p210.body)}</div>
            <div class="tb-answer-slot">${p210.answer_slot}</div>
          </div>
        </div>

        <div class="tb-footer">
          <span class="tb-footer-unit">${m.unit_title}</span>
          <span class="tb-footer-num">${m.printed_page_number}</span>
        </div>
      </div>
    `;
  }

  function renderPage56(m) {
    const cb = m.concept_box;
    const p214 = m.right_problems[0];
    const p215 = m.right_problems[1];

    const leftHtml = m.left_problems
      .map(
        (p) => `
      <div class="tb-problem">
        ${renderProblemHeader(p)}
        <div class="tb-problem-body">${formatBold(p.body)}</div>
        <div class="tb-answer-slot">${p.answer_slot}</div>
      </div>
    `
      )
      .join('');

    return `
      <div class="tb-page-sheet tb-page-verso" data-page-id="PAGE_056">
        <div class="tb-stage-header">
          <span class="tb-stage-b-icon">B</span>
          <span class="tb-stage-title">유형 뽀개기 (2)</span>
        </div>
        <div class="tb-divider"></div>

        <div class="tb-col tb-col-left">
          ${leftHtml}
        </div>

        <div class="tb-col tb-col-right">
          <div class="tb-concept-box">
            <div class="tb-concept-header">
              <div class="tb-concept-header-left">
                <span class="tb-type-pill">${cb.type_code}</span>
                <span class="tb-type-title">${cb.type_title}</span>
              </div>
              <div class="tb-type-ref">${cb.cross_refs.join('<br>')}</div>
            </div>
            <div class="tb-concept-body">
              <div style="display:flex;gap:2.5mm;align-items:flex-start;">
                <div style="flex:1;">
                  <div>• ${formatBold(cb.bullet, ['잘못된 곳'])}</div>
                  <div style="margin-top:2mm;font-size:8.4pt;">➜ ${cb.rule}</div>
                  <div style="margin-top:2mm;font-size:8pt;color:#58595b;">[바른 계산]</div>
                  <div style="text-align:center;margin-top:1mm;">
                    ${renderVerticalDiv(cb.correct_div)}
                  </div>
                </div>
                <div style="border:0.7pt solid #7a7e80;border-radius:2mm;padding:2mm 2.5mm;background:#fafafa;">
                  ${renderVerticalDiv(cb.wrong_div)}
                </div>
              </div>
            </div>
          </div>

          <div class="tb-problem">
            ${renderProblemHeader(p214)}
            <div class="tb-problem-body">${formatBold(p214.body, ['잘못된 곳'])}</div>
            <div class="tb-err-workspace">
              <div>${renderVerticalDiv(p214.wrong_div)}</div>
              <div class="tb-err-arrow">→</div>
              <div class="tb-err-box">
                ${renderVerticalDiv({ divisor: p214.prompt_div.divisor, dividend: p214.prompt_div.dividend, quotient: '', steps: [] })}
              </div>
            </div>
          </div>

          <div class="tb-problem" style="margin-top: 8mm;">
            ${renderProblemHeader(p215)}
            <div class="tb-problem-body">${formatBold(p215.body, ['잘못된 곳'])}</div>
            <div class="tb-err-workspace">
              <div>
                ${renderVerticalDiv(p215.wrong_div)}
                <div class="tb-err-labels">${(p215.wrong_labels || []).join('<br>')}</div>
              </div>
              <div class="tb-err-arrow">→</div>
              <div class="tb-err-box" style="min-height:46mm;">
                ${renderVerticalDiv({ divisor: p215.prompt_div.divisor, dividend: p215.prompt_div.dividend, quotient: '', steps: [] })}
                <div class="tb-err-labels" style="text-align:left;">${(p215.prompt_labels || []).join('<br>')}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="tb-footer">
          <span class="tb-footer-num">${m.printed_page_number}</span>
        </div>
      </div>
    `;
  }

  return {
    originalToRenderModel,
    renderPage55,
    renderPage56
  };
})();
