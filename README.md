# Study Log Dashboard

Reactで作成した学習ログダッシュボードです。
FastAPIで作成したバックエンドAPIと連携し、学習時間の記録と可視化を行います。

---

## 機能

* 学習ログ追加
* 学習ログ編集
* 学習ログ削除
* 総学習時間表示
* 学習時間グラフ表示
* 学習ログ一覧表示

---

## 使用技術

### Frontend

* React
* JavaScript
* Chart.js

### Backend API

* FastAPI
* Python
* SQLite

---

## アプリ構成

Frontend
React

↓

Backend
FastAPI

↓

Database
SQLite

---

## 起動方法

### フロントエンド

```bash
npm install
npm run dev
```

ブラウザで開く

```
http://localhost:5173
```

---

### バックエンド

別のターミナルで

```bash
uvicorn main:app --reload
```

```
http://127.0.0.1:8000
```

---

## API

このアプリは以下のバックエンドAPIを使用しています。

Study Log API
(GET /logs, POST /logs, PUT /logs/{id}, DELETE /logs/{id})

---

## 今後の予定

* 週間学習時間グラフ
* 学習継続日数（streak）
* タグ別学習分析
* AIによる学習アドバイス
