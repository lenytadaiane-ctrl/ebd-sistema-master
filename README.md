# Sistema EBD — Deploy no GitHub Pages

## Passo a Passo Completo

---

### 1. Instale o Node.js (se ainda não tiver)
Acesse https://nodejs.org e baixe a versão LTS.

---

### 2. Crie uma conta no GitHub
Acesse https://github.com e crie sua conta gratuita.

---

### 3. Crie um repositório novo no GitHub
- Clique em **"New repository"**
- Nome: `ebd-app`
- Deixe **Public**
- Clique em **"Create repository"**

---

### 4. Edite o package.json
Abra o arquivo `package.json` e substitua `SEU_USUARIO` pelo seu usuário do GitHub:

```
"homepage": "https://SEU_USUARIO.github.io/ebd-app",
```

---

### 5. Abra o terminal na pasta do projeto e rode:

```bash
npm install
```

---

### 6. Faça o primeiro envio para o GitHub

```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/ebd-app.git
git push -u origin main
```

---

### 7. Publique no GitHub Pages

```bash
npm run deploy
```

Aguarde terminar. Vai aparecer: **"Published"**

---

### 8. Ative o GitHub Pages no repositório
- No GitHub, vá em **Settings → Pages**
- Em **Branch**, selecione `gh-pages` → `/root`
- Clique em **Save**

---

### 9. Acesse o app!
Após 1-2 minutos, acesse:
```
https://SEU_USUARIO.github.io/ebd-app
```

---

## Para atualizar o app no futuro

Sempre que quiser publicar uma nova versão:

```bash
git add .
git commit -m "atualização"
git push
npm run deploy
```
