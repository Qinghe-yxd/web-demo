# 数据模型

## 概述
项目使用内存态与浏览器本地存储保存商品和购物车信息，不涉及后端数据库。

---

## 数据结构

### Product

**描述:** 商品基础信息与详情展示字段。

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| id | string | 主键 | 商品唯一标识 |
| name | string | 非空 | 商品名称 |
| price | number | 非空 | 当前售价 |
| originalPrice | number | 非空 | 原价 |
| sales | number | 非空 | 销量 |
| stock | number | 非空 | 库存 |
| category | string | 非空 | 商品分类 |
| description | string | 非空 | 商品简介 |
| images | string[] | 非空 | 商品图片列表 |
| colors | string[] | 非空 | 可选颜色 |
| sizes | string[] | 非空 | 可选尺寸 |
| specs | object | 非空 | 参数集合 |
| tags | string[] | 可空 | 标签 |

### CartItem

**描述:** 购物车中的商品条目。

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| productId | string | 非空 | 对应商品 ID |
| quantity | number | 最小 1 | 购买数量 |
| selected | boolean | 非空 | 是否参与结算 |
| color | string | 非空 | 已选颜色 |
| size | string | 非空 | 已选尺码 |
| campaign | string | 可空 | 活动标识 |
| unitPrice | number | 可空 | 命中活动时的覆盖单价 |

### Banner

**描述:** 首页轮播图数据。

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| id | string | 主键 | 轮播图唯一标识 |
| title | string | 非空 | 宣传标题 |
| subtitle | string | 非空 | 副标题 |
| image | string | 非空 | 图片地址 |
| href | string | 非空 | 跳转链接 |
