# Usa uma imagem leve do Node
FROM node:18-alpine

# Define diretório de trabalho
WORKDIR /app

# Copia arquivos de dependência
COPY package*.json ./

# Instala dependências
RUN npm install --production

# Copia restante do código
COPY . .

# Expõe porta configurada
EXPOSE 3030

# Comando padrão
CMD ["npm", "start"]
