// =======================
// JavaScript 基本文法まとめ（ふりがな付き）
// =======================

// ---------- 変数 ----------
let userName = "Hiro";        // let：あとで変更できる変数（例：名前を保存）
const PI = 3.14;          // const：変更できない定数（例：円周率）


// ---------- データ型 ----------
let userAge = 18;             // 数値（Number）
let isStudent = true;     // 真偽値（Boolean：true/false）
let fruitList = ["apple", "banana", "orange"]; // 配列（複数のデータをまとめる箱）
let personInfo = { name: "Hiro", age: 18, student: true }; // オブジェクト（情報をセットで管理）

// ---------- 文字列の書き方 ----------
console.log("Hello " + userName);           // 文字列の結合（古い書き方）
console.log(`Hello ${userName}, age ${userAge}`); // テンプレートリテラル（バッククォートで埋め込みが可能）

console.log("A", "B", "C");  // 出力 → A B C

// ---------- 演算子 ----------
let numX = 10;
let numY = 3;
console.log(numX + numY); // 足し算 → 13
console.log(numX - numY); // 引き算 → 7
console.log(numX * numY); // 掛け算 → 30
console.log(numX / numY); // 割り算 → 3.333...
console.log(numX % numY); // 割り算の余り → 1
console.log(numX ** numY); // 累乗（10^3 = 1000）

// ---------- 条件分岐 ----------
let testScore = 80;
if (testScore >= 90) {
  console.log("Excellent!"); // 条件1：90点以上なら
} else if (testScore >= 60) {
  console.log("Good!");      // 条件2：60点以上なら
} else {
  console.log("Try again...");// それ以外（60点未満）
}

// switch文（値ごとに分岐）
let signalColor = "red";
switch (signalColor) {
  case "red":
    console.log("Stop!"); // redのとき
    break;
  case "yellow":
    console.log("Caution!"); // yellowのとき
    break;
  case "green":
    console.log("Go!" ); // greenのとき
    break;
  default:
    console.log("Unknown color"); // どれでもないとき
}

// 三項演算子（1行で書けるif）
let ageMessage = (userAge >= 20) ? "Adult" : "Minor";
console.log(ageMessage); // 18歳 → Minor

// ---------- 繰り返し ----------
for (let i = 0; i < 3; i++) {
  console.log("forループ: " + i); // 0,1,2 を順番に表示
}

let j = 0;
while (j < 3) {
  console.log("whileループ: " + j); // 条件がtrueの間繰り返す
  j++;
}

// do-while文の例
// 「条件をあとで判定する」ので、最低1回は必ず実行されるループ

let k = 0; // 変数kを0で初期化（カウンタ）

do {
  // doブロック内：まず最初に必ず実行される
  console.log("do-whileループ: " + k); // kの値を表示する
  k++; // kを1増やす（カウンタを進める）
} while (k < 3); 
// ループ条件：kが3未満ならもう一度doの中を実行する
// 流れ：k=0 → 実行 → k=1 → 条件チェック → 実行 … → k=3で終了

// whileループ → 先に条件をチェック → 条件がfalseなら1回も動かないことがある
// do…whileループ → 先に処理を実行してから条件チェック → 最低1回は必ず動く

// ---------- 関数 ----------

// 1. function宣言（従来の書き方）
function greet1(name) {
  console.log("Hello, " + name + "!");
}
greet1("Hiro");
// → 特徴：
// ・functionのあとに関数名をつけて定義
// ・どこからでも呼び出せる（「巻き上げ（hoisting）」される）
// ・昔からある書き方で、シンプル



/// 2. 関数式（function expression）
// → 「無名関数（名前がない関数）」を作って、それを変数に代入する書き方。
// → 代入した変数名が、そのまま関数を呼び出すための名前になる。

// constで変数 greet2 を宣言
// function(name) { ... } は「無名関数」＝関数に名前をつけない書き方
// この無名関数を greet2 に代入することで、greet2が関数として使えるようになる
const greet2 = function(name) {
  // 引数 name を受け取って
  // "Hi, " と結合してコンソールに出力する処理
  console.log("Hi, " + name + "!");
}; 
// セミコロン ; が必要なのは「代入文」だから（関数宣言には不要）

// 関数の呼び出し
greet2("Hiro"); 
// 実行結果 → Hi, Hiro!

// ------------------ 特徴まとめ ------------------
// 1. 「無名関数」を変数に代入するので「関数式（function expression）」と呼ばれる
// 2. function宣言と違って hoisting（巻き上げ）されない
//    → このコードより前で greet2() を呼び出すとエラーになる
// 3. 変数なので const/let/var で管理できる
//    → constなら再代入できない、let/varなら別の関数を代入できる
// 4. 無名関数だけでなく「名前付き関数」を代入することも可能
//    （ただし代入した変数名を使って呼び出すのが一般的）

// 3. アロー関数（新しい書き方）
const greet3 = (name) => {
  console.log("Hey, " + name + "!");
};
greet3("Hiro");
// → 特徴：
// ・functionを書かずに「=>」で定義する新しい書き方
// ・シンプルで見やすい
// ・「this」の扱いが特別（外側のスコープを引き継ぐ）
// ・短い処理を書くときに便利（1行なら {} や return を省略できる）

/*
function宣言
→ 昔からの標準的な書き方。定義する前に呼んでも動く（hoisting）。

関数式（functionを代入）
→ 無名関数を変数に入れる形。定義前には呼べない。

アロー関数
→ 簡潔に書ける新しい形。this の扱いが違うので、オブジェクトの中で使うと注意が必要。
*/

// =======================
// function宣言 vs 関数式（無名関数）
// =======================

// ---------- function宣言 ----------
function greet3() {
  console.log("Hello!");
}
// ・関数に直接名前（greet1）をつけて定義
// ・スクリプトを読み込むときに巻き上げ（hoisting）されるので
//   宣言より前に呼び出しても動く
greet1(); // → Hello!

// ---------- 関数式（無名関数を変数に代入） ----------
const greet4 = function(name) {
  console.log("Hi, " + name + "!");
};
// ・無名関数（名前をつけない関数）を「関数式」として書き
//   それを変数 greet2 に代入している
// ・呼び出すときは変数名を使う → greet2()
// ・変数なので const/let/var を使える（管理の仕方を選べる）
// ・宣言より前に呼ぶとエラーになる（hoistingされない）

greet4("Hiro"); // → Hi, Hiro!

// =======================
// 使用例 1: 配列に関数を入れる
// =======================
const actions = [
  function() { console.log("走る！"); },  // 無名関数1
  function() { console.log("ジャンプ！"); }, // 無名関数2
  function() { console.log("攻撃！"); }   // 無名関数3
];

// 配列のインデックスを使って関数を呼び出せる
actions[0](); // → 走る！
actions[1](); // → ジャンプ！
actions[2](); // → 攻撃！

// =======================
// 使用例 2: 関数を引数として渡す
// =======================

// doSomething という関数を定義
// 引数 action を受け取り、その中で action() を実行している
// → 「関数を引数に渡すと、その関数を実行できる」仕組み
function doSomething(action) {
  action(); // ここで action に入ってきた関数を呼び出す
}

// ---- 無名関数を直接渡す例 ----
doSomething(function() {
  // doSomething に「この無名関数」を渡している
  // doSomething の中で action() が呼ばれると、この関数の中身が実行される
  console.log("勉強する！");
}); 
// 実行結果 → 勉強する！

// ---- 変数に入れた関数を渡す例 ----
// greet2 は「引数 name を受け取って挨拶する関数」だった
doSomething(greet2); 
// doSomething 内部で greet2() が呼ばれるが、引数が渡されていないので
// name = undefined となり → "Hi, undefined!" が表示される
// （もし doSomething(greet2.bind(null, "Hiro")); とすれば "Hi, Hiro!" になる）

// =======================
// 使用例 3: setTimeoutなどのコールバック
// =======================

// setTimeout(関数, ミリ秒) の形で使う
// 第1引数には「一定時間後に実行したい関数」を渡す
// 第2引数には「待つ時間（ミリ秒）」を指定する（1000 = 1秒）
setTimeout(function() {
  // この関数が「3秒後に実行」される
  console.log("3秒後に実行されました！");
}, 3000);

// コールバックとは？
// → 「あとで呼び出すために渡す関数」のこと
//   ・setTimeoutに渡した関数は「3秒後に呼び出される」
//   ・doSomethingに渡した関数は「その場で action() として呼び出される」
//   → 共通点：関数を「値」として扱えるから、引数として渡せる


// 戻り値を返す関数
function add(a, b) {
  return a + b; // a+b の結果を返す
}
console.log(add(5, 3)); // 8

// =======================
// JavaScript の n進法（基数変換）
// =======================

// ---------- 数値リテラル ----------
// JSでは 0b, 0o, 0x を先頭につけて書ける

let bin = 0b1010; // 2進数 (binary) → 10進数で 10
let oct = 0o12;   // 8進数 (octal)  → 10進数で 10
let hex = 0xA;    // 16進数 (hex)   → 10進数で 10

console.log(bin, oct, hex); 
// → 10 10 10 （全部10進数の10として出力される）

// ---------- 10進数 → n進数に変換 ----------
// .toString(基数) を使う
let num = 255;

console.log(num.toString(2));  // → "11111111"  (2進数)
console.log(num.toString(8));  // → "377"       (8進数)
console.log(num.toString(16)); // → "ff"        (16進数)

// toString(基数) は 2〜36 まで使える
console.log(num.toString(36)); // → "73" （36進数では 0〜9 + a〜z を使う）

// ---------- n進数 → 10進数に変換 ----------
// parseInt(文字列, 基数) を使う
console.log(parseInt("11111111", 2));  // → 255
console.log(parseInt("377", 8));       // → 255
console.log(parseInt("ff", 16));       // → 255

// ---------- 例: 任意の進数変換関数 ----------
function convertBase(str, from, to) {
  // まず文字列を "from進数" として10進数に変換
  let decimal = parseInt(str, from);
  // その数を "to進数" の文字列に変換
  return decimal.toString(to);
}

console.log(convertBase("1010", 2, 16)); // 2進数"1010" → 16進数 "a"
console.log(convertBase("ff", 16, 2));   // 16進数"ff" → 2進数 "11111111"

// ---------- 配列操作 ----------
let numbers = [1, 2, 3, 4, 5];
numbers.push(6);     // 配列の末尾に追加
numbers.pop();       // 配列の末尾を削除
numbers.shift();     // 先頭を削除
numbers.unshift(0);  // 先頭に追加
console.log(numbers);

// ---------- forEach ----------
// forEach は「配列の各要素に対して順番に処理を行う」メソッド
// 引数に「関数」を渡して、その関数が要素ごとに呼ばれる
numbers.forEach(n => 
  console.log("forEach: " + n)
);
// この場合：
// 1回目 → n = 1 → "forEach: 1" を出力
// 2回目 → n = 2 → "forEach: 2" を出力
// ...
// 最後まで要素がなくなるまで繰り返す
// forEach は「新しい配列を返さない」＝単純に処理を実行するだけ

// ---------- map ----------
// map は「配列の各要素に処理をして、新しい配列を作る」メソッド
// ここでは n * 2 をしているので、全要素が2倍になった配列を返す
let doubled = numbers.map(n => n * 2);

console.log(doubled); 

// ---------- まとめ ----------
// ・forEach → 配列の要素を順番に処理するが、新しい配列は作らない
// ・map → 配列の要素を加工して、新しい配列を返す

// =======================
// JavaScript オブジェクト解説
// =======================

// オブジェクトとは？
// → 名前（キー）と値（バリュー）をペアでまとめて管理する入れ物。
// → 「もの（モノ）」をそのままプログラムで表現できる仕組み。
// → 例：人間なら「名前」「年齢」「職業」などの情報をひとまとめにできる。

// ---------- 人を表すオブジェクト ----------
let person = {
  name: "Hiro",     // キー: name, 値: "Hiro"
  age: 18,          // キー: age, 値: 18
  isStudent: true,  // キー: isStudent, 値: true
  greet: function() { // メソッド（関数も値として入れられる）
    console.log("こんにちは！私は " + this.name + " です。");
  }
};
console.log(person.name);   // プロパティにアクセス → Hiro
console.log(person.age);    // → 18
person.greet();             // メソッド呼び出し → こんにちは！私は Hiro です。

// ---------- オブジェクトの追加・削除 ----------
person.height = 170;   // 新しいプロパティを追加
delete person.isStudent; // プロパティを削除
console.log(person);

// ---------- 商品を表すオブジェクト ----------
let item = {
  id: 101,
  name: "りんご",
  price: 120,
  inStock: true,
  info: function() {
    console.log(`${this.name} は ${this.price}円 です`);
  }
};
item.info(); // → りんご は 120円 です

// ---------- ゲームキャラを表すオブジェクト ----------
// ---------- ゲームキャラを表すオブジェクト ----------
let player = {
  // nicknameプロパティ（キャラの名前）
  nickname: "勇者ヒロ",

  // hpプロパティ（体力を表す数値）
  hp: 100,

  // mpプロパティ（魔力を表す数値）
  mp: 50,

  // attackメソッド（キャラの攻撃アクションを表す関数）
  attack: function() {
    // this.nickname → このオブジェクトの nickname を参照する
    console.log(this.nickname + " の攻撃！");
  },

  // healメソッド（キャラの回復アクションを表す関数）
  heal: function() {
    // this.hp → このオブジェクトの hp にアクセス
    this.hp += 10; // HPを10回復
    console.log(this.nickname + " は回復した！HP: " + this.hp);
  }
};

// attackメソッドを呼び出す → "勇者ヒロ の攻撃！" と表示
player.attack();

// healメソッドを呼び出す → hpが110に増え、メッセージを表示
player.heal();


// ---------- オブジェクトの中にオブジェクトを入れる（ネスト） ----------
let school = {
  name: "神山まるごと高専",
  students: [
    { name: "Hiro", age: 18 },
    { name: "Taro", age: 19 }
  ],
  introduce: function() {
    console.log(this.name + " の生徒は " + this.students.length + " 人です。");
  }
};
school.introduce(); // → 神山まるごと高専 の生徒は 2 人です。
console.log(school.students[0].name); // → Hiro

// ---------- Dateオブジェクトの生成 ----------

// new は「コンストラクタ」を呼び出すキーワード
// コンストラクタとは「オブジェクトを新しく作る特別な関数」のこと
// Date() コンストラクタを new で呼ぶと「現在の日時を持ったオブジェクト」が作られる
let now = new Date();

// now をそのまま出力すると、ローカル形式の日時が文字列として表示される
console.log("現在の日時: " + now);
// 例: 現在の日時: Tue Sep 30 2025 11:30:45 GMT+0900 (日本標準時)

// ---------- Dateオブジェクトの情報を取り出す ----------
// 年を取り出す
console.log("年: " + now.getFullYear());

// 月を取り出す（0始まりなので +1 する必要がある）
console.log("月: " + (now.getMonth() + 1));

// 日を取り出す
console.log("日: " + now.getDate());

// 時間（0〜23）
console.log("時: " + now.getHours());

// 分（0〜59）
console.log("分: " + now.getMinutes());

// 秒（0〜59）
console.log("秒: " + now.getSeconds());

// ---------- Dateを文字列に整形 ----------
// 国際標準（ISO 8601）形式に変換
console.log("ISO形式: " + now.toISOString());

// ローカル形式に変換
console.log("ローカル形式: " + now.toLocaleString());

// ---------- 任意の日付を指定して作成 ----------
// new Date(年, 月-1, 日, 時, 分, 秒)
// 月は0始まり（0=1月, 11=12月）なので注意
let birthday = new Date(2007, 4, 10, 12, 30, 0);
console.log("指定した日時: " + birthday);
// → Thu May 10 2007 12:30:00 GMT+0900 (日本標準時)

// ---------- 日付同士の差分を計算 ----------
// Date同士を引き算すると「ミリ秒の差」が得られる
let diff = now - birthday;
console.log("生まれてからのミリ秒: " + diff);

// ミリ秒を日数に換算する（1000ms * 60s * 60m * 24h = 1日）
let days = Math.floor(diff / (1000 * 60 * 60 * 24));
console.log("生まれてからの日数: " + days + "日");

// =======================
// 新しい知識編（発展）
// =======================

// ---------- filter ----------
// filterは「条件に合う要素だけを取り出して新しい配列を作る」
let numbers2 = [1, 2, 3, 4, 5, 6];
let evens = numbers2.filter(n => n % 2 === 0);
console.log("偶数だけ: ", evens); // → [2, 4, 6]

// ---------- reduce ----------
// reduceは「配列を1つの値にまとめる」メソッド
// ここでは合計を求める
let sum = numbers2.reduce((acc, n) => acc + n, 0);
console.log("合計: ", sum); // → 21

// ---------- クラスと継承 ----------
// class はオブジェクトを作る設計図
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(this.name + " が鳴いた！");
  }
}

// extends を使うと「継承」ができる（親クラスの機能を引き継ぐ）
class Dog extends Animal {
  speak() {
    console.log(this.name + " がワンと鳴いた！");
  }
}
let dog = new Dog("ポチ");
dog.speak(); // → ポチ がワンと鳴いた！

// ---------- 非同期処理（Promiseとasync/await） ----------
// JavaScriptは時間のかかる処理（通信やタイマーなど）を「非同期」で扱う

// Promise（約束オブジェクト）
let promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("3秒後に成功！"), 3000);
});

promise.then(msg => console.log(msg)); // → 3秒後に「成功」メッセージが出る

// async/await を使うと「同期っぽく」書ける
async function waitExample() {
  let result = await promise; 
  console.log("awaitの結果: " + result);
}
waitExample();

// ---------- スプレッド構文 (...) ----------
// 配列やオブジェクトを展開できる便利な書き方
let arrA = [1, 2, 3];
let arrB = [...arrA, 4, 5]; // arrAを展開して新しい配列に追加
console.log(arrB); // → [1, 2, 3, 4, 5]

let objA = { namae: "Hiro", nennrei: 18 };
let objB = { ...objA, student: true }; 
console.log(objB); // → { name: "Hiro", age: 18, student: true }

// ---------- 分割代入（Destructuring assignment） ----------
// 配列やオブジェクトの値を「まとめて変数に取り出す」便利な書き方

// ---------- 配列の分割代入 ----------
// [a, b] の形にすると、配列の1番目をaに、2番目をbに入れる
let [a, b] = [10, 20];
console.log(a, b); 
// → 10 20
// 普通なら let a = arr[0]; let b = arr[1]; と書くところを短縮できる

// ---------- オブジェクトの分割代入 ----------

// {name, age} と書くと、同じキーを持つ変数に自動で値が入る
let { namae, nennrei } = objA;
console.log(namae, nennrei); 
// → Hiro 18
// 普通なら let name = objA.name; let age = objA.age; と書く必要がある

// ---------- 名前を変えて取り出す ----------
// ageを別の変数名 personAge にして取り出すことも可能
let { nennrei: personAge } = objA;
console.log(personAge); 
// → 18
// この場合、"age"というキーを探して、その値を personAge という変数に入れている
// （ageという変数は作られない）

// ---------- デフォルト値を設定できる ----------
// プロパティが存在しない場合に、あらかじめ値を入れておくことができる
let { country = "Japan" } = objA;
console.log(country);
// → Japan
// objAにはcountryがなかったので、デフォルトの "Japan" が使われた

// ---------- ネストしたオブジェクトから取り出す ---------- 
let school1 = {
  name: "神山まるごと高専",
  location: { city: "神山町", prefecture: "徳島" }
};

// ネストしたオブジェクトを分割代入で取り出す
let { location: { city, prefecture } } = school;
console.log(city, prefecture);
// → 神山町 徳島


// =======================
// 新しい知識編（超詳しくコメント付き）
// =======================

// ---------- fetch（API通信） ----------
// fetch() はWebサーバーやAPIにリクエストを送り、データを取得する関数
// fetch(url) は Promise（非同期処理の結果を入れる箱のようなもの）を返す
// そのため、then() や async/await で扱う
fetch("https://jsonplaceholder.typicode.com/posts/1") // サンプルAPI
  .then(response => response.json()) // レスポンスを JSON に変換
  .then(data => console.log("APIのデータ:", data)) // 変換後のデータを表示
  .catch(error => console.error("エラー:", error));
// ※ ネットワークエラーやパースエラーがあったときは catch に入る

// ---------- async / await ----------
// Promise を「同期処理っぽく」書ける文法
// async を関数につけると、その関数の中で await が使える
async function getData() {
  try {
    // fetch が終わるまで待つ（非同期処理を一時停止）
    let response = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    // JSONに変換が終わるまで待つ
    let data = await response.json();
    console.log("async/awaitで取得:", data);
  } catch (error) {
    // エラーが発生した場合に処理が入る
    console.error("エラー:", error);
  }
}
getData();

// ---------- try...catch ----------
// エラーが出てもプログラムを止めずに処理できる
try {
  let result = 10 / 0; // JSでは割り算の0はエラーではなく Infinity になる
  console.log("計算結果:", result);
  throw new Error("自分でエラーを投げることもできる"); 
  // throw → 強制的にエラーを発生させる
} catch (e) {
  console.error("エラーが発生:", e.message); 
  // エラー内容をキャッチして表示
}

// ---------- JSON ----------
// JSONは「データの共通フォーマット」＝文字列として保存・送信する
let obj = { name: "Hiro", age: 18 };

// JSON.stringify() → オブジェクトをJSON文字列に変換
let json = JSON.stringify(obj);
console.log("JSON文字列:", json); 
// → {"name":"Hiro","age":18}

// JSON.parse() → JSON文字列をオブジェクトに戻す
let parsed = JSON.parse(json);
console.log("オブジェクトに戻す:", parsed); 
// → { name: 'Hiro', age: 18 }

// ---------- モジュール（export / import） ----------
// コードを複数ファイルに分けて使える仕組み（ES6から追加）
// 例： fileA.js と fileB.js に分けて使う

// fileA.js
// export function hello() {
//   console.log("Hello from module!");
// }

// fileB.js
// import { hello } from "./fileA.js"; 
// hello(); // → Hello from module!
// ※ Node.jsやブラウザで使うときは "type": "module" を指定する必要がある

// ---------- Optional chaining ----------
// ?. を使うと「存在しないかもしれないプロパティ」にアクセスしてもエラーにならない
let user = { profile: { name: "Hiro" } };
console.log(user.profile?.name);    // → Hiro（存在するので値が返る）
console.log(user.settings?.theme);  // → undefined（存在しないがエラーにならない！）

// ---------- Null合体演算子（??） ----------
// 左側の値が null または undefined の場合に右側の値を使う
let nickname = null;
console.log(nickname ?? "ゲスト"); // → ゲスト（nullなので右側が採用される）

let nickname2 = "宏幸";
console.log(nickname2 ?? "ゲスト"); // → 宏幸（null/undefinedではないのでそのまま）

// =======================
// async と await の説明
// =======================

// async は「非同期関数」を作るキーワード
// この関数の戻り値は必ず Promise になる
async function fetchData() {
  // await は「Promise が解決されるまで待つ」キーワード
  // ここでは Promise が終わるまで処理を一時停止する
  let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  
  // response.json() も Promise を返すので await で待つ
  let data = await response.json();

  // data の中身を返す（Promise.resolve(data) になる）
  return data;
}

// async 関数を呼び出すと Promise が返る
fetchData().then(result => {
  // .then を使って非同期の結果を受け取ることができる
  console.log("取得したデータ:", result);
});

// =======================
// ポイントまとめ
// =======================
// 1. async をつけると関数は必ず Promise を返す
// 2. await は Promise の結果が返るまで「一時停止」する
// 3. await は async 関数の中でしか使えない
// 4. コールバックや .then を使わずに、直感的に書けるのが利点

// =======================
// Promise の説明
// =======================

// Promise とは「非同期処理の結果」を表すオブジェクト
// 「いまは分からないけど、将来 resolve（成功）か reject（失敗）が返ってくる」約束のこと

// Promise を自分で作る例
let promise2 = new Promise((resolve, reject) => {
  // 非同期処理の代わりに setTimeout を使って2秒後に結果を返す
  setTimeout(() => {
    let success = true; // 成功か失敗かを決めるフラグ

    if (success) {
      resolve("成功しました！"); // 成功時の値
    } else {
      reject("失敗しました..."); // エラー時の値
    }
  }, 2000);
});

// Promise の使い方
promise2
  .then(result => {
    // resolve された時の処理
    console.log("結果:", result);
  })
  .catch(error => {
    // reject された時の処理
    console.error("エラー:", error);
  })
  .finally(() => {
    // 成功・失敗どちらでも必ず実行される処理
    console.log("処理が終了しました");
  });

// =======================
// ポイントまとめ
// =======================
// 1. Promise は「非同期処理の結果を将来的に返す箱」
// 2. resolve(...) → 成功したときの値を返す
// 3. reject(...) → 失敗したときのエラーを返す
// 4. then(...)   → 成功時の処理を登録
// 5. catch(...)  → 失敗時の処理を登録
// 6. finally(...)→ 結果に関わらず最後に実行する処理

// async/await はこの Promise をもっと簡単に書sくための仕組み

