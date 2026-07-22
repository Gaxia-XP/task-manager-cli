# Task Manager CLI

A simple command-line task manager for practicing Git workflows.

## Setup

```bash
npm install
```

## Usage

List tasks:
```bash
npm start list
```

More commands coming soon...

## Git Practice Project

This project is designed for learning Git collaboration between 2 developers.

## Git Quick Reference

### Unstaging Files

ถ้า `git add` ไฟล์ผิดโดยไม่ตั้งใจ:

```bash
# เอาไฟล์ออกจาก staging area (ไฟล์ยังอยู่)
git restore --staged <file>

# หรือใช้คำสั่งเก่า
git reset HEAD <file>
```

**ตัวอย่าง:**

```bash
# เผลอ add ไฟล์ที่ไม่ต้องการ
git add secrets.env config.js

# เอา secrets.env ออก
git restore --staged secrets.env

# ตรวจสอบ
git status
# Output: เหลือแค่ config.js ใน staging
```

**Unstage ทั้งหมด:**

```bash
git restore --staged .
```
