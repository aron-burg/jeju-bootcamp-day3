/**
 * 「제주 아이의 하루」 설문에 가상 이용자 50명의 응답을 제출합니다.
 * 실제 사람이 답한 것이 아닌 연습용 자료입니다. 실제 조사 결과로 쓰지 마세요.
 *
 * 구글 폼 편집 화면의 ⋮ 메뉴 > [Apps Script]에서 submitSampleResponses 를 [실행]합니다.
 * 다시 실행해도 50건을 넘겨 제출하지 않고, 중간에 멈췄으면 이어서 제출합니다.
 */
function submitSampleResponses() {
  // 한 묶음이 한 사람. 여덟 자리는 1~8번 문항에서 고른 보기의 순서(0 = 답하지 않음).
  const PEOPLE = (
    '04332422 12833223 12432352 12842124 22532231 21631224 ' +
    '21823114 23332523 33832124 31322413 41831115 41234213 ' +
    '43731213 53831123 52631224 63832223 01832213 12433342 ' +
    '12533331 13244331 21832223 21234323 22733323 22433243 ' +
    '31831113 31235223 33731223 43831114 43631124 41832213 ' +
    '51332423 61113333 61423442 03733323 11225332 11334433 ' +
    '12633233 21322422 23831213 21122322 21532322 31522211 ' +
    '31631213 32831214 41121212 41532212 51831214 51122213 ' +
    '62234322 64523321'
  ).split(' ');

  const form = FormApp.getActiveForm();
  const items = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).map(item => item.asMultipleChoiceItem());
  const options = items.map(item => item.getChoices().map(choice => choice.getValue()));
  const sizes = options.map(list => list.length).join();
  if (sizes !== '6,4,8,5,5,5,5,5') {
    throw new Error('폼의 문항이나 보기 수가 달라져서 멈췄습니다: ' + sizes);
  }

  const props = PropertiesService.getScriptProperties();
  const done = Number(props.getProperty('sampleCount') || 0);
  for (let i = done; i < PEOPLE.length; i++) {
    const response = form.createResponse();
    items.forEach((item, q) => {
      const pick = Number(PEOPLE[i][q]);
      if (pick) response.withItemResponse(item.createResponse(options[q][pick - 1]));
    });
    response.submit();
    props.setProperty('sampleCount', String(i + 1));
  }

  Logger.log('이번에 제출한 가상 응답: ' + (PEOPLE.length - done) + '건');
  Logger.log('폼의 전체 응답: ' + form.getResponses().length + '건');
}
