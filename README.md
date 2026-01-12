jorge barreiros 25853
joao fialho 25859

# Projeto DevOps — Backend em Node.js com Docker e Kubernetes

Este projeto implementa um serviço backend simples em **Node.js/Express**, empacotado com **Docker** e orquestrado em **Kubernetes (Minikube)**.  
Inclui configuração de **ConfigMap**, **Secret**, **Deployment**, **Service (NodePort)** e armazenamento temporário com **EmptyDir**.

---

## 🚀 Funcionalidades

- API backend em Node.js que devolve uma mensagem configurável
- Configuração externa via **ConfigMap** e **Secret**
- Deployment Kubernetes com 3 réplicas
- Exposição via **NodePort**
- Volume temporário **EmptyDir**
- Totalmente executável em Minikube

---

## 📁 Estrutura do Projeto

projeto-devops/
│
├── app.js
├── package.json
├── Dockerfile
│
└── k8s/
├── configmap.yaml
├── secret.yaml
├── deployment.yaml
└── service.yaml


---

## 🐳 Docker

### Construir a imagem

```bash
docker build -t backend-app:v1 .

``para testes locais
docker run -p 3000:3000 backend-app:v1

```Iniciar o Minikube
minikube start

```Aplicar ConfigMap e Secret
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml

``Aplicar o Service

kubectl apply -f k8s/service.yaml

``Verificar Recursos

kubectl get pods

kubectl get svc

kubectl get endpoints backend-service


```Aceder ao Backend

minikube service backend-service --url
///http://192.168.49.2:32000

```Testar a API
curl http://192.168.49.2:32000


``ConfigMap`
apiVersion: v1
kind: ConfigMap
metadata:
  name: backend-config
data:
  APP_MESSAGE: "Olá do Kubernetes!"


```Secret

apiVersion: v1
kind: Secret
metadata:
  name: backend-secret
type: Opaque
data:
  PASSWORD: c2VuaGExMjM=

```Deployment

3 réplicas

Porta 3000

Volume EmptyDir

Variáveis vindas de ConfigMap e Secre

```Service (NodePort)
NodePort: 32000
