# これは何

個人ブログの[AI SDK で JSON を返す](https://blog.bigdragon.tech/articles/aisdk-json)のソースコードです。

AI SDK経由でAmazon Bedrockを呼び出し、JSONが返ってきます(特に日本人のダミーデータが生成されます)。

# 使い方

1. Denoをインストール
1. AWSの認証情報をセット
1. `./main.ts`を実行、もしくは`deno run --allow-env --allow-net main.ts`を実行
