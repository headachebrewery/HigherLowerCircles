// The game deck: real Circles avatars on Gnosis Chain, each with the number of
// other avatars that trust them (`trustedBy`) — the core Circles "web of trust"
// primitive. Harvested from the Circles indexer (https://rpc.aboutcircles.com/)
// via `sdk.rpc.profile.getProfileView`. Trust counts are a snapshot; the game
// refreshes them live at runtime when the indexer is reachable.
//
// Regenerate with `pnpm gen:deck` (scripts/gen-deck.mjs). Do not hand-edit.

export type Avatar = {
  /** Gnosis Chain address of the Circles avatar. */
  address: string;
  /** Display name from the avatar's profile. */
  name: string;
  /** Number of avatars that trust this avatar (the value players guess on). */
  trustedBy: number;
  /** IPFS CID of the full profile — used to lazily resolve the avatar image. */
  cid: string;
  /** "human" or "group". */
  kind: "human" | "group";
};

export const DECK: Avatar[] = [
  {
    "address": "0x59f0cd12b4d9c51a75aabb8903d793676044b436",
    "name": "artrix28",
    "trustedBy": 45,
    "cid": "QmNxnxvCzg2GF3Cfs8cgsyvHgNYXYBLmXLyALixVT5ZsxQ",
    "kind": "human"
  },
  {
    "address": "0xb2bd88f6ea51b7e98c9623e26536cf48a65125e7",
    "name": "dirkjaeckel (old)",
    "trustedBy": 40,
    "cid": "QmQWeoqAXCnU6C7peX8iFGjGkQK5nGwCHx3551MPCLewif",
    "kind": "human"
  },
  {
    "address": "0xedbb3e6b20d7feab040d3f431a3ec9546817dc61",
    "name": "cryptoraton",
    "trustedBy": 27,
    "cid": "QmPHx8DqMWZ5tg9jYyRBdXAiThd9tHbEwfsD14HnQame2b",
    "kind": "human"
  },
  {
    "address": "0x93e49046f6fb1480807c28aa6ae627015db01fb4",
    "name": "vanshikasrivastava",
    "trustedBy": 23,
    "cid": "QmTRd1xRgvb8G8Pf3szFCi57ctacSXxTVdKVJNJGWyWAXk",
    "kind": "human"
  },
  {
    "address": "0x0f37f742c0fd1e2e3745ecc024bf8a1ff7061965",
    "name": "moonbird",
    "trustedBy": 21,
    "cid": "QmcUgfpfRp1UHJCuPBvX6v5hcnhrw4vF2jxbRLqaD7Fb7F",
    "kind": "human"
  },
  {
    "address": "0xf745fbb0b5031d66c30c9224158815910c76c18e",
    "name": "max007",
    "trustedBy": 20,
    "cid": "Qmd7PEmyLDjp3uF3rBc5ts85HKyyCRuyUBQ1codktDaDrk",
    "kind": "human"
  },
  {
    "address": "0x1d7ae8bbcfa8c4c449228130bd0a381a2d1514f0",
    "name": "Beno",
    "trustedBy": 19,
    "cid": "QmPjXJirKdsV1mb6FUhAQBK3Xmi2xd1DN58roh518XY78d",
    "kind": "human"
  },
  {
    "address": "0x40391cd612a9f5d1fa01a0eeca8a091a2320f4e4",
    "name": "redphonecrypto",
    "trustedBy": 17,
    "cid": "QmY7v8uR8LfEzZcHha96C4SnRRD1o2CRzQqkiisu4LeKr3",
    "kind": "human"
  },
  {
    "address": "0x70452cb079a1c4032f120aa2493022886a56df3d",
    "name": "cryptobitz",
    "trustedBy": 16,
    "cid": "QmQ9fHmNTLtfvDfGmKPngpExwQMCWBdBzy9W2aGyMyeh7z",
    "kind": "human"
  },
  {
    "address": "0xfa376bdec9003014d907a4f9aae749de0b01dafb",
    "name": "web123",
    "trustedBy": 16,
    "cid": "QmeaGUFLQHkseDqocfQBonGRGurwu5SKZSZsr11355msXd",
    "kind": "human"
  },
  {
    "address": "0xc162a50c9a467a6c801541dfcb6c2f1c5b4c0085",
    "name": "cryptogirl",
    "trustedBy": 15,
    "cid": "QmUcHCmJJ5KnnUnTSqb9PWrkBRjQtRYpUTLtWDVLsrccDr",
    "kind": "human"
  },
  {
    "address": "0x1d05d960d3b6ce8514ba8baf49488b2ebb5134dc",
    "name": "daece",
    "trustedBy": 15,
    "cid": "QmX5CdK2WXPYvBbeeq6UddHWp5ZeXUkNrBJh2xwVbzj9Jk",
    "kind": "human"
  },
  {
    "address": "0x424e0d45439620ba07d258876b0e56c79dcdf2d1",
    "name": "BASED",
    "trustedBy": 15,
    "cid": "QmTkfq8zoQ1H1QJv3e3mExhWUs1Mb8o7sE6Er68RigEA5P",
    "kind": "human"
  },
  {
    "address": "0x5b5de416f9986caaa523380974a5cfe49790f983",
    "name": "Web3Arjun",
    "trustedBy": 15,
    "cid": "QmVjaKyrU44pabW8joDCwmZm926iF37Z6RBERXSUhxXRhb",
    "kind": "human"
  },
  {
    "address": "0x5811e690830a9c5c5fb3fc9031300cea5b0e054a",
    "name": "Linsey",
    "trustedBy": 15,
    "cid": "QmT8XnnsiHWwUo9k98SKbAE1mm9GxXc28DmXJcRJc3pS1T",
    "kind": "human"
  },
  {
    "address": "0x257ac9d4d92bbed126ba10fd3025e4b99f8964e2",
    "name": "cryptojacen",
    "trustedBy": 14,
    "cid": "Qmbo93tNWQX2EBHAmPZuewA7MDwgnautgL6fAEKAw6GKop",
    "kind": "human"
  },
  {
    "address": "0xfa83e2119b2e4873ee6a1c039b9b4090ee2412b8",
    "name": "sunflower",
    "trustedBy": 14,
    "cid": "QmbaqHizYuJeLHgorfcUqfgGDfottUZFLpY9Y9hRr8CNod",
    "kind": "human"
  },
  {
    "address": "0xcadd4ea3bcc361fc4af2387937d7417be8d7dfc2",
    "name": "scbuergel",
    "trustedBy": 13,
    "cid": "QmWsMQHxxWhuY7X927YdwvTfAoL8vRR2gs2HVHEq6J9sqj",
    "kind": "human"
  },
  {
    "address": "0xbc877078c77c825bc9b5de5115934ac7d7e260d5",
    "name": "Sunshine2019",
    "trustedBy": 13,
    "cid": "QmasLdCC8CVDVALY2dzFaDE8JfvpXgQYGjjbLebvfC3mLV",
    "kind": "human"
  },
  {
    "address": "0xccb5ea4526f51d55e443a181504fcf780c4126b5",
    "name": "Lingfen",
    "trustedBy": 10,
    "cid": "QmQuhnJ42Q8oE1gxVTxK3rEGeCMt2HvAFVdXBjDZVRDpBD",
    "kind": "human"
  },
  {
    "address": "0x941b8b262ae7590973a1e4c89727662d4da25d4d",
    "name": "jdieguez",
    "trustedBy": 10,
    "cid": "QmQBJA78L6bTVzp6wjuQpjhGJ3SEsdbEMpPoVYkcR4qBRk",
    "kind": "human"
  },
  {
    "address": "0x46848fa6c521e7fc90f8983b6fb8dd60d4cdb94a",
    "name": "redcat",
    "trustedBy": 10,
    "cid": "QmQRTEM1qFz4Pn3fzc7LoJ3SozUHceViopD8CihfPUijF3",
    "kind": "human"
  },
  {
    "address": "0x404265460064ba8bb60a6cc31b094e83f8f018a1",
    "name": "maximilian",
    "trustedBy": 10,
    "cid": "QmWkotKTFVWESEyqVr2M96UwnW336P1J5KGgmPF2hMXGvN",
    "kind": "human"
  },
  {
    "address": "0xb530d69c56ab6a1bc32656a34f38bd1daec350e7",
    "name": "Anastacia201",
    "trustedBy": 10,
    "cid": "Qmb73VR1ZgT5GWRTVxCo5K33Sq6xCEi7jZYYgw6UaKTPkC",
    "kind": "human"
  },
  {
    "address": "0xfd793250c555600acde7ed6b580eb4d98b896033",
    "name": "TomCruise",
    "trustedBy": 10,
    "cid": "Qmc7f3M2CTR9YEkR7tchUAgg19KAvtFfD6vFSLbcuqCtNf",
    "kind": "human"
  },
  {
    "address": "0xb5227a2181b7041a4998eb06cbce0108a5d509e7",
    "name": "Dao",
    "trustedBy": 9,
    "cid": "QmbcCZpoGizTybVxHEXHuiwGztdcZtkvFbKJoqVo9L3ZCm",
    "kind": "human"
  },
  {
    "address": "0x3d5a342c9136f79aade3fff98795f45eabd4f620",
    "name": "ZER8",
    "trustedBy": 9,
    "cid": "QmSmAKU4bhVbDfCc3CbcN1mqhZcfhL68THnzUWcNApQ7wQ",
    "kind": "human"
  },
  {
    "address": "0x86cc745adad6a62a400b80f2247c543b4397035f",
    "name": "leonari",
    "trustedBy": 9,
    "cid": "QmXfL9pv2FJVTpgnyceGWJNqeWnmBLQGFBQzkjKobQxadk",
    "kind": "human"
  },
  {
    "address": "0xe56db0e58b1a5ca1eb08bb69229758f638721007",
    "name": "cryptobert",
    "trustedBy": 8,
    "cid": "QmYSebCcNeb3v8WzTNX8QNKkgvmBGBiRNjtkQbJxbmD8sp",
    "kind": "human"
  },
  {
    "address": "0xe714e42c147efc494e7c8beb4c84b3fb267024d7",
    "name": "Star",
    "trustedBy": 8,
    "cid": "QmWBtSJUjWu8CXN31WzEGGXEfKG9sxFMf9k3NdjmrrSoDx",
    "kind": "human"
  },
  {
    "address": "0xe6cb4945cc8e0ddd22a8cfa9119d8141bbef7f5a",
    "name": "Few",
    "trustedBy": 7,
    "cid": "QmZE5GkcTeocwJGRJ5paAgjKk9y34N4ao59U7mFZg4bxdB",
    "kind": "human"
  },
  {
    "address": "0x31f233bce4cd3b1135ba6c0c35262bcda5ec3c87",
    "name": "redshark",
    "trustedBy": 7,
    "cid": "QmcjvFnhZWK6LF23qawcHwGdhsUEw2X3wjfv2nTFbw77Go",
    "kind": "human"
  },
  {
    "address": "0xefa0a0aea56c2253474c010d11453ee1eb23cdde",
    "name": "paynet",
    "trustedBy": 6,
    "cid": "QmdXZXTKXpZtUwCHUB1FGoiPxwtH1ekr7Bvh9ZGcQ83RLe",
    "kind": "human"
  },
  {
    "address": "0xa8dde09a883e57f71ce421b4dde13e724e26713d",
    "name": "PAY",
    "trustedBy": 6,
    "cid": "QmQLqigmT3FdvN3Ec8n5RXR1S2LBgpp3VQSBXmR5rQCibd",
    "kind": "human"
  },
  {
    "address": "0xa981407d3e1174e1eaf51dd5ae5fa6c38f10827a",
    "name": "greenfox",
    "trustedBy": 6,
    "cid": "QmZMbmrDDMzUzzy3m4VUuoeRdWvQfnWqPsrZgPUcvZ5b3T",
    "kind": "human"
  },
  {
    "address": "0x54baa3f30cbe05b70aaedc328352aed40e4fafa7",
    "name": "sunshine",
    "trustedBy": 6,
    "cid": "QmUgzCE8F7VV3NLAhkXFAxvJn9zsBoHPPx3Jb4QqBQ4drh",
    "kind": "human"
  },
  {
    "address": "0xe009e21a77431a5a9f6bdcca1fe97ae8b18bcc3d",
    "name": "MoonIque",
    "trustedBy": 6,
    "cid": "QmY5bs1QB72vrmXfxbh9aUTEfu782E2wkdVdu3xDjuDd8T",
    "kind": "human"
  },
  {
    "address": "0x77716516583fb004c11e2c5ef94f160c6388859d",
    "name": "Fox",
    "trustedBy": 6,
    "cid": "QmRUFYmFVrjdikCtFECX4DMzJVgzmr2sFgyeUoAUbrH5Qv",
    "kind": "human"
  },
  {
    "address": "0x502dd570aab9f25e84dff43633c5b8ce5fad953d",
    "name": "Berlin",
    "trustedBy": 5,
    "cid": "QmXz8RkjfhhgtLXsb7gjvR9jKX46HQj2QtuUEPQrFX4j2h",
    "kind": "human"
  },
  {
    "address": "0xe8561a1abf52ae16151f909b3cd225a0503b4989",
    "name": "catherina",
    "trustedBy": 5,
    "cid": "QmScbrTCb9iBDtifSN4P4nVAFXbpPFyptD3jD6saZzmAsa",
    "kind": "human"
  },
  {
    "address": "0x9b2eeaf668d8358cf1178a9419a45cbbe43ddb7a",
    "name": "CATALONIA",
    "trustedBy": 5,
    "cid": "QmZMLRu41V4tQtvzcH6o1eqGAYi48Fica1uRkrswk57uLD",
    "kind": "human"
  },
  {
    "address": "0xed84574479dbf9e1a0328d0c5834843a7b1f22b7",
    "name": "tommr1412",
    "trustedBy": 5,
    "cid": "QmZ8qD7qz7kuActqFJPdREPyeZyYX9mRkUXNwAbJmxh45b",
    "kind": "human"
  },
  {
    "address": "0x3005a4fd851040650cf919770c602f841cca9ae1",
    "name": "artforro94806",
    "trustedBy": 4,
    "cid": "QmPHWHSA4hNFVMVZrU1ukfNao137GdFfS2Xtq1mwbb376E",
    "kind": "human"
  },
  {
    "address": "0x3beb418847ef0170d1c65ec93fdb72f629af3d67",
    "name": "Cryptowolfe",
    "trustedBy": 4,
    "cid": "QmfTNpfzK3uxfKYBQiNzVzLTihPogXif1QVz3yLsM4PQkA",
    "kind": "human"
  },
  {
    "address": "0xe5b3d93f02759ec036e8eca0d5b50da8cccd75c2",
    "name": "MoneyGram",
    "trustedBy": 4,
    "cid": "QmZdjKAYJSCQZAGvJSQpPjGHKmGjvjQuyPnrFfaVfhEJNT",
    "kind": "human"
  },
  {
    "address": "0xca95d5bb02ff23e4f67bcc2e5ecf36c5148572ea",
    "name": "metamask",
    "trustedBy": 4,
    "cid": "QmcB7PVM3UWyzAxuayeZLx8e5Y5LYi9xmg7Ve4jfSQp8pH",
    "kind": "human"
  },
  {
    "address": "0x0d8bfa3e583f28ebcf8004fdcd09fc808b8675f6",
    "name": "Bern",
    "trustedBy": 4,
    "cid": "QmWsHu2tRK88vxiwBrdz4CVvXCVA3SuXAACKEdPGy77Q3V",
    "kind": "human"
  },
  {
    "address": "0x06633295e4d12ddb3a642be0e606436da3932fa0",
    "name": "berteotti",
    "trustedBy": 4,
    "cid": "QmRGwf8XTRXCReEV2GiDqJrHWwNE2D3rHGD3LY2r4DdEME",
    "kind": "human"
  },
  {
    "address": "0x76e00769a855358291b0675648194fd07f9824d4",
    "name": "bigbang",
    "trustedBy": 4,
    "cid": "QmRAwbgsg7aUqPC7AWAsfpFoWYsLeeHfVMWpUo8uuHShhm",
    "kind": "human"
  },
  {
    "address": "0xcda0a35cde40caeaed2cd965951328f4eaeb24d0",
    "name": "catharine",
    "trustedBy": 4,
    "cid": "QmYmgsaq7NszPt7jZE28HRDiRHBEDoEFpRYh3KE3GULMRn",
    "kind": "human"
  },
  {
    "address": "0x58c501da8e501ef12a961204db547e9766576c61",
    "name": "Cathleen",
    "trustedBy": 4,
    "cid": "QmevrkTxHB9FbJ5kcRGnXEoy3zNfHfntJox7Fpw9wgVNHb",
    "kind": "human"
  },
  {
    "address": "0x1fb361afec6a385051aee581aa2d9f342d72b444",
    "name": "catlinh3980",
    "trustedBy": 4,
    "cid": "QmeKKU6tpaER2QgewnnNmcK3RTgudqp1CweLNvkT9LNQxQ",
    "kind": "human"
  },
  {
    "address": "0xd83511a896c7d8be8c14a4b14a31a583a8b8eba4",
    "name": "DOG",
    "trustedBy": 4,
    "cid": "QmSTk2HtcG4NpEFPy6cDtWgQyxPxfbg8AsPH4jK8V3iK4w",
    "kind": "human"
  },
  {
    "address": "0x32c77f17c9c23429dde582a8bfc4a661aae5956a",
    "name": "Benaby",
    "trustedBy": 4,
    "cid": "QmVuW6DgNesheojZAbXHEZyNmpUz153yBKNu77BmGFYrGM",
    "kind": "human"
  },
  {
    "address": "0xaf7508df764aaf1bc6a59f0773791f03807b47b4",
    "name": "ben",
    "trustedBy": 4,
    "cid": "QmbASHyfjAkuM3X4yE8YqHQjZDVV31HtrtAuDWMCmRfc6i",
    "kind": "human"
  },
  {
    "address": "0xc7d3df890952a327af94d5ba6fdc1bf145188a1b",
    "name": "Max",
    "trustedBy": 3,
    "cid": "Qme2v4pG9G7K9zEq7gHpCXwJiEBjqHh6Rxr9A2cSyrTBYs",
    "kind": "human"
  },
  {
    "address": "0x3b603581f37864f231ac6da2e6852d857d541cf3",
    "name": "Circles Beta Devs & Builders",
    "trustedBy": 3,
    "cid": "QmSExdNTtjrKvGVdYFLm6CUaEQnVR6VMDu3ytmXVzGcxD1",
    "kind": "group"
  },
  {
    "address": "0xe186d1ccc21398a6b88d0a5c3d249c0737799427",
    "name": "walzph",
    "trustedBy": 3,
    "cid": "QmUFYW8t5Fj5NEAisszxHPxCxqkiwKRcw6x9B4ze2etHXx",
    "kind": "human"
  },
  {
    "address": "0x71109ad1635e2a33e3c3f79768d7ba9d94009b51",
    "name": "PAYMENT",
    "trustedBy": 3,
    "cid": "QmTm54sVMfPq1ortiPYndWvhrcijadVcvQUaQztcqPnYk9",
    "kind": "human"
  },
  {
    "address": "0x0690d6f3c461a7e4240a3e5660c5e9d021f505c8",
    "name": "etheria",
    "trustedBy": 3,
    "cid": "QmPFRuTzZHxq5PAFN6eYZsCwd9HyL9zaK2q9w2wWQ1T1JK",
    "kind": "human"
  },
  {
    "address": "0xdc76589803e3f57eb8daac673476047c809bad73",
    "name": "Web3",
    "trustedBy": 3,
    "cid": "QmQqZAqSwxf9UwxgzMTWPRKwxoC7Gk3ng1UKC1qqcm6bo4",
    "kind": "human"
  },
  {
    "address": "0xd7ddc7d0c4acba6a4549435a2b4b68e89351282d",
    "name": "starydesign",
    "trustedBy": 3,
    "cid": "QmUamm1pfN4ri6wECrqAcBJSthGciHGGdxgtUatmKCh6Gd",
    "kind": "human"
  },
  {
    "address": "0x97665690618d19a6d4672efb20c9ac98c4518669",
    "name": "hamburg",
    "trustedBy": 3,
    "cid": "QmPh8TkoBNc8GdAEXz72vMaB59XD8JUMgHj3FYUrr6yWw1",
    "kind": "human"
  },
  {
    "address": "0x739d934b274d9f900067e3ce7d90a3491167c452",
    "name": "BigBrother",
    "trustedBy": 3,
    "cid": "Qmaf99qoQEEuY5QsVwXbA8GpkMAXWRZGLWB9Ah47aAev8R",
    "kind": "human"
  }
];
