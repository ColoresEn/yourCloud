# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js + React

## Users

Usuarios técnicos (desarrolladores, power users) que quieren más control sobre sus datos, usuarios no técnicos buscando privacidad sin sacrificar usabilidad, y pequeñas empresas/equipos que buscan una alternativa auto-hospedada a Google Workspace.

## Product Purpose

yourCloud es un dashboard open source que permite a los usuarios integrar Google Drive, Docs, Spreadsheets, Photos, Contacts y otros servicios de Google en su propio VPS. El producto democratiza el auto-hosting de servicios en la nube, permitiendo privacidad y control de datos sin la complejidad técnica tradicional.

## Positioning

A diferencia de Nextcloud u ownCloud que son sistemas de archivos genéricos, yourCloud mantiene integración continua con Google mientras permite self-hosting. Los usuarios no tienen que migrar completamente - pueden mantener la conexión con Google mientras tienen sus datos en su propio servidor.

## Operating Context

Usuarios que actualmente dependen de Google Workspace pero quieren alternativas de privacidad. Flujo de trabajo típico: autenticación con Google OAuth, sincronización selectiva de servicios, acceso vía dashboard web. Entorno: VPS auto-hospedado, navegador web como interfaz principal.

## Capabilities and Constraints

**Capacidades confirmadas:**
- Integración con Google Drive, Docs, Spreadsheets, Photos, Contacts
- Dashboard web centralizado
- Open source
- Auto-hospedaje en VPS propio
- OAuth con Google para autenticación

**Restricciones:**
- Requiere VPS para hospedar
- Depende de Google OAuth (no alternativa de autenticación propia confirmada)
- Integración continua con Google implica dependencia parcial del ecosistema Google

**Facts no decididos:**
- Especificación exacta de servicios de Google a integrar
- Estrategia de sincronización (bidireccional, unidireccional, híbrida)
- Manejo offline de datos
- Sistema de backups

## Brand Commitments

Nombre: yourCloud
Open source
Enfoque en privacidad y control de datos

## Evidence on Hand

Ninguno - proyecto en etapa inicial sin contenido, demos, testimonials o assets visuales confirmados.

## Product Principles

1. **Privacidad por diseño**: Los datos del usuario residen en su propio servidor, no en nubes de terceros
2. **Accesibilidad sobre complejidad**: El auto-hosting no debe requerir conocimientos técnicos avanzados
3. **Transición gradual**: Los usuarios pueden mantener integración con Google mientras migran a self-hosting
4. **Open source transparente**: Código abierto para auditoría y confianza de la comunidad

## Accessibility & Inclusion

No hay requerimientos específicos establecidos aún. El diseño debe seguir estándares WCAG básicos para accesibilidad web.
