# 视频上传大小检查

检查日期：2026-12-10。来源：桌面 `RebHOI/videos.zip`。所有视频保持原文件内容，没有重新编码或压缩。

## GitHub 限制

- Git 推送：单文件超过 100 MiB 会被拒绝，超过 50 MiB 会出现警告。
- GitHub 网页直接上传：单文件不得超过 25 MiB。
- GitHub Pages：发布站点不得超过 1 GB。Git LFS 不能用于 GitHub Pages。
- 官方说明：[文件大小](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)、[Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)、[Git LFS 与 Pages](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage)。

## 初始导入的 29 个视频

共 29 个视频，合计 417.92 MiB。全部小于 50 MiB，因此全部符合普通 Git 推送的单文件要求；8 个文件超过网页上传的 25 MiB 限制，应使用 Git 推送。

| 文件 | 字节数 | MiB | 网页上传 | Git 推送 |
| --- | ---: | ---: | --- | --- |
| `Comapre/HOT3D_1874_coffee_pot_comparison_4k_15fps.mp4` | 8954310 | 8.54 | 符合 | 符合 |
| `Comapre/HOT3D_2389_bottle_bbq_comparison_4k_15fps.mp4` | 9077569 | 8.66 | 符合 | 符合 |
| `Comapre/HOT3D_2771_mug_patterned_comparison_4k_15fps.mp4` | 5710906 | 5.45 | 符合 | 符合 |
| `Comapre/HOT3D_2982_can_tomato_sauce_comparison_4k_15fps.mp4` | 10313605 | 9.84 | 符合 | 符合 |
| `Comapre/HOT3D_3275_bottle_ranch_comparison_4k_15fps.mp4` | 9633806 | 9.19 | 符合 | 符合 |
| `Comapre/HOT3D_comparison_combined_1080p_15fps.mp4` | 10130112 | 9.66 | 符合 | 符合 |
| `In-depth/HOT3D_1874_teapot_in_depth_15fps.mp4` | 26458741 | 25.23 | 超过 25 MiB | 符合 |
| `In-depth/HOT3D_2389_bottle_bbq_in_depth_15fps.mp4` | 31191551 | 29.75 | 超过 25 MiB | 符合 |
| `One-hand/BB13_two_views_1080p_15fps.mp4` | 1424164 | 1.36 | 符合 | 符合 |
| `One-hand/GPMF12_two_views_1080p_15fps.mp4` | 5085975 | 4.85 | 符合 | 符合 |
| `One-hand/MC4_two_views_1080p_15fps.mp4` | 9097177 | 8.68 | 符合 | 符合 |
| `One-hand/MDF12_two_views_1080p_15fps.mp4` | 3471119 | 3.31 | 符合 | 符合 |
| `One-hand/SM4_two_views_1080p_15fps.mp4` | 4567796 | 4.36 | 符合 | 符合 |
| `One-hand/ShSu10_two_views_1080p_15fps.mp4` | 3958581 | 3.78 | 符合 | 符合 |
| `Two-hand/1874_two_views_1080p_15fps.mp4` | 3197226 | 3.05 | 符合 | 符合 |
| `Two-hand/2289_two_views_1080p_15fps.mp4` | 3583659 | 3.42 | 符合 | 符合 |
| `Two-hand/2389_two_views_1080p_15fps.mp4` | 3599628 | 3.43 | 符合 | 符合 |
| `Two-hand/2452_two_views_1080p_15fps.mp4` | 2586954 | 2.47 | 符合 | 符合 |
| `Two-hand/2771_two_views_1080p_15fps.mp4` | 4176338 | 3.98 | 符合 | 符合 |
| `Two-hand/2871_two_views_1080p_15fps.mp4` | 1855044 | 1.77 | 符合 | 符合 |
| `Two-hand/2952_two_views_1080p_15fps.mp4` | 1814375 | 1.73 | 符合 | 符合 |
| `Two-hand/2982_two_views_1080p_15fps.mp4` | 4104303 | 3.91 | 符合 | 符合 |
| `Two-hand/3275_two_views_1080p_15fps.mp4` | 3738986 | 3.57 | 符合 | 符合 |
| `object-pose/ABF12_object_pose_comparison_4k_15fps.mp4` | 42753798 | 40.77 | 超过 25 MiB | 符合 |
| `object-pose/GPMF14_object_pose_comparison_4k_15fps.mp4` | 49575079 | 47.28 | 超过 25 MiB | 符合 |
| `object-pose/MC4_object_pose_comparison_4k_15fps.mp4` | 52025655 | 49.62 | 超过 25 MiB | 符合 |
| `object-pose/can_tomato_sauce_07_object_pose_comparison_4k_15fps.mp4` | 42055943 | 40.11 | 超过 25 MiB | 符合 |
| `object-pose/holder_black_03_object_pose_comparison_4k_15fps.mp4` | 37480807 | 35.74 | 超过 25 MiB | 符合 |
| `object-pose/object_pose_comparison_combined_1080p_15fps.mp4` | 46598579 | 44.44 | 超过 25 MiB | 符合 |

## 压缩包和已有文件

- 原始 `videos.zip` 大小为 449.75 MiB，超过 100 MiB；它未复制到仓库。仓库保留解压后的 29 个 MP4，其中 4 个已按要求从网页展示中移除。
- 没有视频的数字文件夹只包含渲染数据、日志和预览图，因此没有建立空视频栏目，也没有导入这些辅助文件。
- 原仓库的 `static/videos/mug.mp4` 为 36.50 MiB，也超过网页上传的 25 MiB 限制；它未在新版网页中使用。原有素材文件保留。

## 上传方式

请通过 Git 推送网站变更，而不是将这 8 个大于 25 MiB 的文件拖到 GitHub 网页上传。无需启用 Git LFS。

初始导入时网站文件合计约 489.49 MiB（不含 `.git`）。已逐个比对 SHA-256，确认 29 个视频与原压缩包一致。

## 新增 ITW 视频

来源：桌面 `RebHOI/itw/itw`。4 个视频均保持原文件内容，并已逐个比对 SHA-256。

| 文件 | 字节数 | MiB | 网页上传 | Git 推送 |
| --- | ---: | ---: | --- | --- |
| `itw/0010_two_views_1080p_15fps.mp4` | 7057540 | 6.73 | 符合 | 符合 |
| `itw/0012_two_views_1080p_15fps.mp4` | 3799718 | 3.62 | 符合 | 符合 |
| `itw/0014_two_views_1080p_15fps.mp4` | 5043287 | 4.81 | 符合 | 符合 |
| `itw/0015_two_views_1080p_15fps.mp4` | 4956199 | 4.73 | 符合 | 符合 |

新增视频合计 19.89 MiB；最大 6.73 MiB，全部低于网页上传的 25 MiB 限制。

仓库共导入 33 个视频，网页展示 29 个，分为 6 个栏目。超过 25 MiB 的导入文件仍为原来的 8 个；没有任何导入视频超过 100 MiB。
加入 ITW 视频和主流程图后，网站文件合计约 514.02 MiB（不含 `.git`），低于 GitHub Pages 的 1 GB 上限。
