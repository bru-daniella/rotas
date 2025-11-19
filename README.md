# Estudo de Caso com Rotas - Prática 08

Este estudo de caso é um projeto realizado para demonstrar a aplicação de alguns conceitos e arquiteturas vistas na aula.

## 🛠️ Tecnologias

Este projeto possui duas partes, uma web e uma mobile e está estruturado em:
- Web
    - React
    - Vite
    - Bootstrap 5
- Mobile
    - React Native
    - Expo
    - Expo Router e React Navigation

## 🛣️ Rotas
### Web
As rotas da aplicação Web seguem o definido no arquivo `routes.ts` existente na raiz da aplicação, e são as seguintes:

* `projects`: A Index, que exibe a lista de todos os produtos
* `projects/detail`: A aba de detalhes do produto

### Mobile
As rotas da aplicação Mobile são estruturas através dos arquivos e pastas criadas dentro da pasta app, como determinado pelo `Expo Router`, e são as seguintes:

* `/`: A Index, que exibe a lista de todos os produtos
* `projects/detail`: A aba de detalhes do produto

## ⚙️ Como Executar

```
ATENÇÃO: A execução é realizada de formas distintas e em portas distintas para cada um dos módulos da aplicação
```
### Clone o repositório:

```bash
git clone 
cd estudo-de-caso
```

### Para acessar o módulo Web:

#### Acesse a pasta da aplicação Web:

```bash
cd web
```

#### Instale as dependências via npm:

```bash
npm i
```

#### Execute:

```bash
npm start
```

```
A aplicação estará disponível na porta 5173, tal qual http://localhost:5173
```

### Para acessar o módulo Mobile:

#### Acesse a pasta da aplicação Mobile:

```bash
cd mobile
```

#### Instale as dependências via npm:

```bash
npm i
```

#### Execute:

```bash
npm start
```

```
A aplicação estará disponível na porta 8081, tal qual http://localhost:8081
```

OBS: Para acessar a aplicação mobile em um dispositivo Android ou iOS, é necessário baixar o aplicativo Expo Go e escanear o QR Code exibido após a execução do `npm start`


