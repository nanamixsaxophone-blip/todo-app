# my ToDo
**ビタミンカラーで健康的かつ心地よく自己管理ができるシンプルな ToDo アプリ**

## アプリケーションの概要
Spring Bootと Reactを連携させたタスク管理アプリケーションです。タスクの登録・表示・完了状態の切り替え・削除に加え、ツールバーの虫眼鏡ボタンから検索ができます。

## 開発した背景や理由
修了考査の制作課題として、フロントエンド、バックエンドおよびデータベースの連携を実践するために開発しました。日々のタスクを簡潔に視覚化できる実装を目指しました。

## 工夫した点や苦労した点
### 工夫した点
* 温かみのあるビタミンカラーで統一し、タスクに追われる現代人の心を癒すデザインを心がけました。
* 追加ボタンの右隣に折りたたみ式の虫眼鏡ボタンを配置し、スペースの省略と機能の明快さを実現しました。
* バックエンド未起動や通信エラー時に、画面上で原因がわかるアラートを表示するようにしました。

### 苦労した点
* 初めてエディターを分けて開発を行ったので、フロントエンドの二重起動ロックや、バックエンドの起動確認など、環境構築時の切り分けに時間がかかりました。生成AIにエラーの原因やタイポについて尋ね、何度もフィードバックをもらいました。シンプルなToDoアプリを作るうえで、8割は自身でタイピングを行いましたが、こんなにもたくさんのコードを記述しなければならないことや、TOPページを作成し、よく見かける機能を追加するためには、この5ヶ月で学んだ多くの知識が必要なことを知りました。

## アプリケーションのデモ画像
![my ToDo 画面](./docs/Top.png)

*Top画面*

![my ToDo 画面](./docs/add.png)

*タスク追加＆表示*

![my ToDo 画面](./docs/search.png)

*検索中*

![my ToDo 画面 活用時](./docs/check.png)

*タスク完了時のチェックボックスを実装*

## 主な使用技術
* **フロントエンド**：React, Vite, JavaScript, CSS
* **バックエンド**：Java 21, Spring Boot, Spring Web / Spring Data JPA, Maven
* **データベース**：MySQL 8.0 (Docker / コンテナ名:`todo-mysql`)
* **その他**：GitHub

## ER 図
現時点では単一テーブル（`todos`）構成を想定しています。
![ER図](./docs/ER.png)

*単一構成です。*

## ローカル環境での起動方法
* ①Docker Desktopで todo-mysql コンテナを起動する。
```bash
docker start todo-mysql
```
※composeファイルを使っている場合： docker compose up -d

* ②cd todo-project-backendを実行し、ディレクトリを移動。SpringBootを起動する。

```bash
  cd todo-project-backend
  .\mvnw spring-boot:run
```
※application.properties は環境変数（DB_URL / DB_USERNAME / DB_PASSWORD）を参照するため、設定してから起動します。

* ③VSコードで
```bash
cd todo-front
npm install
npm run dev
```
　を実行し、Reactを起動する。

* ④ブラウザで http://localhost:5173/ にアクセスする。

