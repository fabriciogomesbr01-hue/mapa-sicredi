# Mapa comercial Sicredi

Mapa e lista das 102 cooperativas Sicredi com o estágio comercial de cada uma: cliente, reunião feita, em contato ou sem contato. Também guarda as pessoas de contato e as anotações. Tudo é gratuito: GitHub Pages para hospedar e Supabase (plano Free) para o login com GitHub e os dados da equipe.

Arquivos:
- `index.html`: a página.
- `data.js`: cooperativas (Banco Central) e o mapa.
- `config.js`: endereço e chave pública do Supabase.
- `supabase.sql`: cria as tabelas e as regras de acesso.

Enquanto o `config.js` estiver vazio, a página funciona em **modo local**: cada navegador guarda só os seus próprios status.

---

## 1. Publicar no GitHub Pages (grátis)

**Opção A: pelo site, sem instalar nada**
1. Entre em github.com e clique em **New repository**.
2. Dê o nome `mapa-sicredi`, deixe **Public** (no plano gratuito o Pages só funciona em repositório público) e clique em **Create repository**.
3. Clique em **uploading an existing file**, arraste todos os arquivos desta pasta e clique em **Commit changes**.
4. Vá em **Settings > Pages**. Em *Branch* escolha `main` e `/ (root)`, depois clique em **Save**.
5. Em 1 ou 2 minutos o endereço aparece ali, no formato `https://SEU_USUARIO.github.io/mapa-sicredi/`.

**Opção B: pelo terminal (GitHub CLI)**
```
winget install GitHub.cli
gh auth login
```
Depois disso, o Claude consegue criar o repositório e ativar o Pages para você.

> O repositório é público: qualquer pessoa pode ver a lista de cooperativas, que é um dado público do Banco Central. Estágios, contatos e anotações **não** ficam no repositório. Eles ficam no Supabase, protegidos pelo login.

## 2. Criar o Supabase (grátis, sem cartão)
1. Crie uma conta em supabase.com e clique em **New project**, no plano **Free**.
2. Abra **SQL Editor > New query**, cole o conteúdo de `supabase.sql`, troque `SEU_USUARIO_GITHUB` pelos usuários do GitHub da equipe (um por linha) e clique em **Run**.
3. Em **Project Settings > API**, copie a *Project URL* e a *anon public key* para o `config.js`. A anon key pode ficar pública: quem protege os dados são as regras do SQL.

## 3. Ligar o login com GitHub (grátis)
1. No GitHub, vá em **Settings > Developer settings > OAuth Apps > New OAuth App**.
   - Homepage URL: o endereço do Pages, por exemplo `https://SEU_USUARIO.github.io/mapa-sicredi/`.
   - Authorization callback URL: `https://SEU_PROJETO.supabase.co/auth/v1/callback`. O endereço exato aparece no Supabase, no passo 2 abaixo.
   - Gere um **Client secret**.
2. No Supabase, vá em **Authentication > Sign In / Providers > GitHub**, ative, cole o Client ID e o Client secret e salve.
3. Em **Authentication > URL Configuration**, coloque o endereço do Pages em *Site URL* e também em *Redirect URLs*.

## 4. Liberar mais pessoas depois
Rode uma vez o arquivo `equipe.sql` no **SQL Editor** do Supabase. A partir daí, quem é **administrador** clica em **Equipe**, no topo do mapa, e adiciona ou remove pessoas pelo usuário do GitHub ou pelo e-mail principal da conta GitHub. Membros veem e atualizam o mapa; administradores também gerenciam a equipe.

Sem a página, também dá para fazer pelo Supabase: **Table Editor > equipe > Insert row**.

### Entrar sem GitHub (e-mail e senha)
Rode uma vez o arquivo `acesso-email.sql` no **SQL Editor**. Depois disso, o administrador cadastra o e-mail da pessoa em **Equipe**. A pessoa clica em **Entrar** e depois em **Primeiro acesso: criar senha**, escolhe a senha e confirma o e-mail pelo link que recebe. Se esquecer a senha, usa **Esqueci a senha**.

Para os e-mails de confirmação chegarem a qualquer pessoa, configure um envio próprio (SMTP) em **Authentication > Emails > SMTP Settings**. O envio embutido do Supabase só entrega para os membros da organização no Supabase. Quem não está nessa tabela vê o mapa, mas não vê nem edita os estágios e contatos.
