# 面杀法官助手

仅供线下狼人杀法官使用的微信小程序。无需注册、登录或让玩家扫码，数据仅保存在本机微信缓存中。

## 功能

- 内置 22 个预设板子、34 种角色资料，支持自定义选角和房间规则
- 最多置顶 5 个板子，自定义板子首次更新默认置顶首位
- 按座位录入身份并校验数量
- 引导夜间行动、警长竞选、投票、放逐、自曝与特殊技能结算
- 自动判断胜负，支持步骤回退、对局日志和中断续局
- 内置板子规则、角色说明与 Q&A

## 打开方式

在微信开发者工具中导入本文件夹，编译后即可预览。项目已配置 AppID；无权限时可改用测试号。

「规则手册 → 关于与支持」提供反馈链接复制和赞赏入口。赞赏使用原生 `reward` 组件（基础库 3.17.5 起支持），需先在「开发者助手」开通、绑定本人贴图号或公众号并发布相关贴图；未开通或暂不符合展示条件时，组件不显示。

## 开发

规则以 `docs/流程.md`、`docs/狼人杀板子规则大全.md` 和 `docs/角色描述与QA.md` 为准。

```bash
node tests/game-engine.test.js
node tests/game-page.test.js
node tests/reference-pages.test.js
node tests/setup-page.test.js
node tests/custom-board.test.js
node tests/custom-flow.test.js
node tests/index-page.test.js
```
