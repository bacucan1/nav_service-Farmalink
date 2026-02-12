# 🧭 Nav Service - Catálogo de Productos Farmacéuticos

Sistema de búsqueda inteligente para productos farmacéuticos con múltiples estrategias y sugerencias contextuales, implementado con **Strategy Pattern**, **Factory Method** y arquitectura frontend **React + Vite**.

## 🏗️ Arquitectura

### Backend (Node.js + Express + TypeScript)
- **4 Estrategias de Búsqueda**: Exact, Partial, Category, Fuzzy (Levenshtein)
- **Factory Method**: Centralización de creación de estrategias
- **Service Layer**: Lógica de negocio y generación de sugerencias
- **REST API**: 3 endpoints (/search, /suggest, /categories)

### Frontend (React + Vite + TypeScript)
- **Componentes Modernos**: SearchBar, ResultCard, SuggestionList
- **API Service**: Conexión con backend con manejo de errores
- **UI/UX**: Diseño oscuro, real-time suggestions, métricas de rendimiento

## 📊 Catálogo de Productos Farmacéuticos

15 productos farmacéuticos en 4 categorías principales:
- **Medicamentos** (8 productos): Analgésicos, antibióticos, antiinflamatorios, vitaminas
- **Suplementos** (2 productos): Multivitamínicos, probióticos  
- **Cuidado Personal** (1 producto): Productos de higiene y bienestar
- **Equipamiento Médico** (4 productos): Dispositivos de monitoreo, accesorios médicos

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+
- npm o yarn

### 1. Instalar Dependencias

```bash
# Backend
cd api
npm install

# Frontend
cd ../client
npm install
```

### 2. Ejecutar en Desarrollo

```bash
# Terminal 1: Iniciar API (puerto 3000)
cd api
npm run dev

# Terminal 2: Iniciar cliente (puerto 5173)
cd client
npm run dev
```

### 3. Acceso a la Aplicación

- **Frontend**: http://localhost:5173
- **API Health**: http://localhost:3000/health
- **API Endpoints**: http://localhost:3000/api/*

## 🔍 Estrategias de Búsqueda

### 1. Exact Match (`exact`)
- Coincidencia perfecta del término en el nombre
- Score: 1.0
- Uso: `"Ibuprofeno 600mg"` → producto exacto

### 2. Partial Match (`partial`)
- Substring en nombre, descripción o tags
- Score: variable hasta 0.99
- Uso: `"ibuprofeno"` → medicamentos + suplementos relacionados

### 3. Category (`category`)
- Búsqueda dentro de categoría/subcategoría
- Score: 0.5-0.95
- Uso: `"Medicamentos"` + strategy=category

### 4. Fuzzy (`fuzzy`)
- Aproximación con distancia Levenshtein
- Score: >0.45 (threshold configurable)
- Uso: `"ibuprofno"` → sugerencia de "Ibuprofeno"

## 📡 API Endpoints

### GET `/api/search`
Búsqueda con estrategia específica
```
?q=ibuprofeno&strategy=partial&category=Medicamentos&limit=10
```

### GET `/api/suggest`
Sugerencias en tiempo real (multi-estrategia)
```
?q=ibu
```

### GET `/api/categories`
Lista de categorías y estrategias disponibles
```
{}
```

## 🎯 Características Avanzadas

### Sugerencias Contextuales
- **Categories**: Agrupación por categoría
- **Related**: Tags frecuentes en resultados
- **Correction**: Términos similares sin resultados
- **Popular**: Búsquedas más frecuentes

### Métricas y Performance
- Tiempo de ejecución por query
- Estrategias utilizadas
- Score de relevancia por resultado
- Conteo de resultados

### UI/UX Features
- Debounced real-time suggestions (280ms)
- Visual feedback de match types
- Responsive design
- Dark theme profesional

## 🧪 Testing de Casos de Uso

```bash
# Búsqueda exacta
curl "http://localhost:3000/api/search?q=Ibuprofeno%20600mg&strategy=exact"

# Búsqueda parcial
curl "http://localhost:3000/api/search?q=ibuprofeno&strategy=partial"

# Búsqueda por categoría
curl "http://localhost:3000/api/search?q=&strategy=category&category=Medicamentos"

# Búsqueda fuzzy (errores tipográficos)
curl "http://localhost:3000/api/search?q=ibuprofno&strategy=fuzzy"

# Sugerencias en tiempo real
curl "http://localhost:3000/api/suggest?q=ibu"
```

## 🏆 Patrones de Diseño Implementados

### Strategy Pattern
```typescript
interface ISearchStrategy {
  search(products: Product[], request: SearchRequest): SearchResult[];
}
```
- 4 estrategias intercambiables
- Extensible para nuevos algoritmos
- Desacoplamiento de lógica

### Factory Method
```typescript
class SearchFactory {
  static create(type: StrategyType): ISearchStrategy
}
```
- Creación centralizada de estrategias
- Validación de tipos
- Fácil mantenimiento

## 📈 Performance Optimizations

- **Normalization**: UTF-8 + diacritics removal
- **Lazy Loading**: On-demand suggestion loading  
- **Result Merging**: Multi-strategy combination
- **Scoring Algorithm**: Weighted relevance calculation
- **Debouncing**: Reduced API calls

## 🛠️ Build para Producción

```bash
# Build API
cd api && npm run build

# Build Cliente
cd client && npm run build

# Ejecución producción
cd api && npm start  # API en puerto 3000
# Servir build/client con nginx/apache
```

## 🤖 Extensiones Futuras

- [ ] Integración con fuse.js para fuzzy avanzado
- [ ] Cache Redis para resultados frecuentes
- [ ] Analytics de búsquedas
- [ ] Machine Learning para ranking personalizado
- [ ] Internacionalización i18n
- [ ] Paginación y filtros avanzados

---

**🚀 Built with ❤️ using Strategy Pattern + Factory Method**