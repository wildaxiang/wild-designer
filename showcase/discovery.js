'use strict';
// 标签只用于筛选。未打标签的作品仍可浏览和搜索。
const moods = {
  简洁: '02 03 07 24 34 38 40',
  自然: '01 09 10 21 22',
  温暖: '05 06 12 17 25 38 39 42',
  有趣: '01 06 13 15 18 27 31 32 35 36 37 38 39 40 41',
  理性: '02 03 07 08 18 26 34',
  复古: '04 09 11 13 19 22 23 28 30 35 41',
  未来感: '14 20 26 31 33',
  强烈: '11 14 15 16 20 23 27 29 30 33 34 37 42',
};
const topics = {
  科技开发: '01 02 03 08 13 18 20 26 31 33 37 40',
  生活成长: '01 05 06 09 10 12 17 19 21 22 25 32 36 38 39 40 42',
  产品商业: '02 03 06 07 14 18 20 24 31 32 34',
  艺术文化: '04 07 10 11 12 16 17 19 21 22 23 24 25 28 29 30 35 41 42',
  角色故事: '01 05 06 07 08 09 13 14 15 16 27 30 31 32 33 35 36 37 38 39 40 41 42',
};
function discover(items, { mood, topic, query }) {
  const term = query.trim().toLowerCase();
  return items.filter((s) => {
    if (mood && !moods[mood].split(' ').includes(s.id)) return false;
    if (topic && !topics[topic].split(' ').includes(s.id)) return false;
    if (/^\d+$/.test(term)) return Number(s.id) === Number(term);
    return [s.name, s.en, s.slug, s.title, s.advice, s.summary].some((v) => v.toLowerCase().includes(term));
  });
}
