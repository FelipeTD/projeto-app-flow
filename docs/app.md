# Nome do aplicativo
- Podcast Manager

### Descrição
- Um app ao estilo netflix, onde eu possa centralizar diferentes episodios podcasts separados por categoria

### Domínio
- Podcasts feitos em video

### Funcionalidades
- Listar os episodios podcasts em sessões de categorias
    - [saúde, bodybuilder, mentalidade, humor]
- Filtrar episodios por nome de podcasts 

### Listar os episodios podcasts em sessões de categorias

### Como

#### Feature:
- Listar os episodios podcasts em sessões de categorias

#### Como vou implementar:
- GET: Vou retornar uma API REST (json) o nome do podcast, nome do episodio, imagem de capa, link e categoria

```js
[
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
        categories: ["saúde", "esporte", "bodybuilder"]
    },
    {
        podcastName: "flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdiOV4I",
        cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdiOV4I",
        categories: ["esporte", "corrida"]
    }
]
```

### Filtrar episodios por nome de podcasts 

### Como

#### Feature:
- Listar os episodios podcasts em sessões de categorias

#### Como vou implementar:
- GET: retorna lista de episodios baseado num parametro enviado pelo cliente com o nome do podcast
