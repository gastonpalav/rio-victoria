# La tendencia se mide en 24 h, no contra la lectura anterior

## Por qué

El 4/12 Victoria había bajado de 5,52 m a 5,41 m en dos días y la página decía "Estable · Sin cambios desde la lectura anterior". La tendencia comparaba la última lectura con la anterior. En los puertos que leen cada 2–3 h, y con pasos de 1 cm, una bajada lenta da muchas lecturas iguales seguidas, así que la página dice "Estable" mientras el río baja. Prefectura hace lo mismo ("ESTAC."), pero la gente viene a saber si el río sube o baja.

## Objetivo

- La flecha y el texto dicen si el río subió o bajó en el último día, y cuánto.
- Mismo significado en todos los puertos, y que cualquiera lo pueda comprobar mirando las lecturas.

## Fuera de alcance

- La estimación de los próximos días (`forecast.ts`): tiene su propia tendencia de 3 días.
- Cambiar qué se guarda o cómo se lee de Prefectura.

## Anti-objetivo

- Que 1 cm de ruido haga saltar la flecha entre "Creciendo" y "Bajando".
- Que un hueco en los datos se muestre como si el cambio hubiera pasado en 24 h.

## Enfoques considerados

- **A. Ventana fija de 24 h (elegido).** Fácil de explicar e igual en todos los puertos. En los 69 de 86 puertos que leen cada 12 h casi no cambia nada.
- B. Ventana según el período del puerto (N lecturas hacia atrás). Se adapta a cada puerto, pero el texto cambia de un puerto a otro sin una razón visible.
- C. Pendiente de una recta sobre 24–48 h. Resiste mejor el ruido, pero es una caja negra.

## Reglas

- **Referencia:** la lectura más reciente con `ts <= última − 24 h`.
- **Hueco:** si esa lectura es de hace más de 24 h, se usa igual y el texto da las horas reales, redondeadas ("en las últimas 41 h").
- **Sin referencia:** si no hay lectura de hasta 72 h antes de la última, no hay tendencia (`trend: null`) ni frase de cambio.
- **Estable:** si `|cambio| < 0,02 m`.
- **Frases:**
  - "Baja 11 cm en las últimas 24 h."
  - "Sube 3 cm en las últimas 24 h."
  - "Sin cambios en las últimas 24 h." (cuando es estable)
  - Con hueco, "24 h" se cambia por las horas reales.
  - Desaparece "desde la lectura anterior".
- **Dónde:** la flecha y la frase del Hero, la descripción de los links compartidos (`meta.ts`) y la imagen de vista previa (`og.tsx`) usan la misma tendencia.

## Decisiones que quedan para quien lo implemente

- Cómo traer la lectura de referencia en `getStations`: una consulta por ventana para todos los puertos, sin N+1.
- Qué campos expone el DTO de `/api/stations`. Sugerencia: agregar `refHeightM` y `refTs`, y dejar `prevHeightM` como está, porque `/api/stations` es pública y no sabemos quién la usa. `trend` cambia de significado: pasa a ser el de 24 h.
