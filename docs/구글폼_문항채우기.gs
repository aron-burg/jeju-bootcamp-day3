/**
 * 열려 있는 빈 구글 폼에 docs/설문지.md 의 8문항을 채우고, 응답이 쌓일 구글 시트를 연결합니다.
 *
 * 1. 구글 폼 편집 화면의 ⋮ 메뉴에서 [Apps Script]를 엽니다.
 * 2. 원래 있던 코드를 지우고 이 내용을 모두 붙여 넣은 뒤 저장합니다.
 * 3. fillSurvey 를 [실행]합니다. (처음 한 번은 권한 승인 필요)
 *
 * 이미 내용이 있는 문항이 하나라도 있으면 아무것도 바꾸지 않고 멈춥니다.
 */
function fillSurvey() {
  const TITLE = '「제주 아이의 하루」 이용 경험 설문지';
  const EASE = ['아주 쉬움', '쉬움', '보통', '어려움', '아주 어려움'];

  const form = FormApp.getActiveForm();
  const old = form.getItems();
  if (old.length > 1 || old.some(item => !/^(제목 없는 질문|Untitled Question)?$/.test(item.getTitle().trim()))) {
    throw new Error('폼에 이미 문항이 있어서 멈췄습니다. 빈 폼에서 실행해 주세요.');
  }
  old.forEach(item => form.deleteItem(item));   // 새 폼에 기본으로 들어 있는 제목 없는 문항

  form.setTitle(TITLE);
  form.setDescription([
    '게임을 해 주셔서 감사합니다. 이 설문은 게임을 이용한 경험을 알아보려는 것입니다.',
    '',
    '• 모두 8문항이고, 1~2분쯤 걸립니다.',
    '• 문항마다 하나만 골라 주세요.',
    '• 정답은 없습니다. 느낀 그대로 골라 주세요.',
    '• 이름과 연락처 등 개인정보는 묻지 않아요.',
  ].join('\n'));
  form.setCollectEmail(false);
  form.setConfirmationMessage('답해 주셔서 감사합니다. 🍊');

  const section = title => form.addSectionHeaderItem().setTitle(title);
  const choice = (title, options) =>
    form.addMultipleChoiceItem().setTitle(title).setChoiceValues(options).setRequired(true);

  section('기본 정보');
  choice('1. 나이대를 골라 주세요(선택 사항이므로 고르지 않아도 괜찮습니다).',
    ['~9세', '10~14세', '15~19세', '20~24세', '25~29세', '30대 이상'])
    .setRequired(false);
  choice('2. 이 게임을 주로 어떤 기기로 했나요?',
    ['휴대전화', '노트북 (태블릿 PC / 아이패드 등)', '컴퓨터 (데스크탑 / 렙탑)', '그 밖의 기기']);

  section('게임 이용 경험');
  choice('3. 게임을 하면서 느낀 점에 가장 가까운 것을 골라 주세요.',
    ['화면 보기가 불편했어요', '캐릭터 움직이기가 잘 안돼요(조작 불량)', '수집물 찾기가 힘들었어요', '규칙 이해가 어려워요',
     '제한 시간이 너무 길거나 짧아요', '제주 퀴즈가 마음에 안 들어요', '게임 오류가 있었어요', '불편한 점 없음']);
  choice('4. 화면의 글씨 크기는 어땠나요?',
    ['작음', '조금 작음', '적당함', '조금 큼', '큼']);
  choice('5. 캐릭터를 원하는 곳으로 움직이기는 어땠나요?', EASE);
  choice('6. 수집물을 찾기는 어땠나요?', EASE);
  choice('7. 게임 규칙을 이해하기는 어땠나요?', EASE);
  choice('8. 게임의 제한 시간은 어땠나요?',
    ['많이 부족', '조금 부족', '적당', '조금 여유로움', '많이 여유로움']);

  const sheet = SpreadsheetApp.create(TITLE + ' (응답)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('문항 수: ' + form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).length);
  Logger.log('응답 시트: ' + sheet.getUrl());
}
