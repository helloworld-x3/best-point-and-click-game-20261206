# 灯塔守望者 · The Lighthouse Keeper

[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/helloworld-x3/best-point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/helloworld-x3/best-point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

一只原创点击冒险游戏：望海角的灯塔熄了，风暴正在海上聚集，载着补给的「海鸥号」天亮前就会抵达这片暗礁。你是守塔人阿灯——在黎明之前，让光重新亮起来。

## 玩法

- **三个场景**：守塔人的小屋、悬崖小径、灯室，点场景中的发光标记查看、拾取与交谈。
- **一条与故事绑定的解谜链**：在小屋找到老渔夫的烟斗，还给他换来棚屋钥匙，取出油壶；再到灯室擦净透镜、加油、点火、转动曲柄，点亮灯塔。
- **会记事的 NPC**：老渔夫记得你是否归还了烟斗，对话随之改变，还会提示下一步。
- **物品组合使用**：点物品栏选中物品，再点场景里的东西使用（钥匙开锁、抹布擦透镜、油壶加油、火柴点灯）。
- **胜利结局**：光柱划破风暴，海鸥号安全进港。

## 操作

- 鼠标点击发光标记：查看 / 拾取 / 交谈 / 使用
- 点物品栏的物品选中它，再点场景即可使用；再点一次取消选中
- 悬停在标记上会显示动作提示；点击对话可以快进 / 继续
- 右上角「提示」给出当前进度的下一步，「重新开始」从头再来
- 支持分镜参数：`?shot=start`（标题）`?shot=play`（游玩中）`?shot=puzzle`（灯室解谜）`?shot=end`（胜利）

## 运行

```sh
node serve.ts   # 打开 http://localhost:8080
```

游戏是单个 `game/index.html`（内联 CSS/JS，不联网、不加载任何外部资源），离线可玩。

悬赏页：https://make.fun/bounty/best-point-and-click-game-20261206-2000
