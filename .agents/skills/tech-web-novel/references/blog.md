# 이 블로그에서 쓰는 규칙

이 저장소(Next.js 블로그)에 웹소설을 올릴 때만 쓰는 규칙이다. 나머지 형식은 `obsidian-notion.md`를 따른다.

## 1. 파일 위치

| 무엇 | 위치 | 예 |
|---|---|---|
| 원고 | `apps/blog/posts/웹 소설/<작품이름>.md` | `apps/blog/posts/웹 소설/요청이의-대모험.md` |
| 그림 | `apps/blog/posts-source/attachments/<작품>-<장면>.webp` | `request-adventure-counter.webp` |

- 그림 이름 앞에는 작품 이름(영문)을 붙인다. 다른 글의 그림과 한 폴더에 섞이기 때문이다.
  - ✗ `cover.webp`, `scene1.webp`
  - ○ `request-adventure-cover.webp`

## 2. 머리말

원고 맨 위에 `title`, `description`, `icon`, `date`를 둔다.

```md
---
title: 요청이의 대모험
description: 네트워크, 웹 소설로 배워 보실래요?
icon: layers
date: 2026-12-12
---
```

- `description`은 목록에 보이는 한 줄이다. 줄거리 요약이 아니라 읽고 싶게 만드는 말로 쓴다.
  - ✗ `HTTP 요청이 DNS, TCP, TLS를 거쳐 서버에 도착하는 과정을 설명합니다.`
  - ○ `네트워크, 웹 소설로 배워 보실래요?`
- 노션에 옮길 땐 머리말을 지우고, 맨 위에 회색 날짜 줄을 둔다.

## 3. 그림 넣기

- 그림 경로는 `posts-source/attachments/`부터 쓴다.
  - ✗ `![[request-adventure-counter.webp]]`, `![](../../posts-source/attachments/…)`
  - ○ `![[posts-source/attachments/request-adventure-counter.webp]]`
- 표지(글의 첫 그림)에만 `|lcp`를 붙인다. 화면에 먼저 불러올 그림이라는 표시다.
  - ✗ 장면 그림마다 `|lcp`
  - ○ `![[posts-source/attachments/request-adventure-cover.webp|lcp]]` 한 장만
- 캡션이 필요하면 `<figure className="markdown-image-figure">` 안에 그림과 `<figcaption>`을 넣는다.

```md
<figure className="markdown-image-figure">

![[posts-source/attachments/request-adventure-address-diagram.webp]]

<figcaption>주소를 네 조각으로 끊어 읽기</figcaption>
</figure>
```

## 4. 커밋

- 이 저장소의 커밋 작성자는 저장소 설정(`git config --local user.name`)을 그대로 쓴다. 전역 설정이나 다른 계정으로 바꾸지 않는다.
- 커밋과 push는 사용자가 요청할 때만 한다.
