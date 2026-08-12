# O Meu Supermercado — site institucional

Site de uma página inicial + páginas próprias para cada secção, com visual de mercearia de bairro moderna: verde e vermelho da marca (do letreiro), madeira/tons quentes, tipografia forte e limpa. Objetivo: credibilidade digital.

## Estrutura (rotas próprias, boas para SEO e partilha)

- `/` — Início: hero com o nome da marca e o mote "Mais do que vizinhos, somos família", 3 destaques (fruta e legumes frescos, talho/mercearia, atendimento familiar), pré-visualização do catálogo, faixa de avaliações e bloco de localização com horário.
- `/sobre` — Sobre nós: história do negócio familiar, valores (proximidade, produto fresco, preço justo), fotografia do interior da loja.
- `/catalogo` — Catálogo demonstrativo: ~12 produtos em cartões (imagem, nome, categoria, preço indicativo, unidade), com filtro por categoria (Frutas e Legumes, Mercearia, Talho, Padaria, Bebidas). Nota visível de que os preços são indicativos e podem variar.
- `/avaliacoes` — Avaliações: 5–6 testemunhos de clientes em cartões com estrelas, mais resumo da classificação e ligação ao perfil Google Maps para deixar avaliação.
- `/contactos` — Localização e contactos: morada, mapa Google incorporado no ponto exato do link fornecido, horário, botão "Como chegar" e contactos.

Cabeçalho fixo com navegação nas 5 páginas e rodapé com morada, horário e ligação ao Google Maps.

## Conteúdo e imagens

- As fotos enviadas são referência; não vão para o site. As imagens (fachada/loja em estilo coerente, produtos do catálogo) são geradas.
- Textos escritos em português de Portugal, tom próximo e honesto.
- Dados que não tenho (telefone, email, horário exato, produtos e preços reais) entram como texto de exemplo claramente substituível — basta enviares depois e eu troco.

## Notas técnicas

- TanStack Router: um ficheiro por rota em `src/routes/`, cada uma com `head()` próprio (title, description, og:title, og:description).
- Tokens de cor/tipografia definidos em `src/styles.css` (verde e vermelho da marca em oklch), sem cores fixas nos componentes.
- Catálogo e avaliações a partir de dados estáticos em ficheiros locais — sem base de dados nesta fase.
- Dados estruturados JSON-LD do tipo `GroceryStore` na página de contactos, com morada e coordenadas, para reforçar a presença nas pesquisas.
