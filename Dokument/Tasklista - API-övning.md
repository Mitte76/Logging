# Tasklista – ASP.NET Core Web API

## Huvuduppgift: loggning i MovieAPI

- [x] Gå igenom nuvarande loggning och `LogLevel`-inställningar i MovieAPI.
- [x] Lägg till `ILogger<MoviesController>` i `MoviesController`.
- [x] Lägg in relevanta `LogDebug`-meddelanden för viktiga händelser i controllern, till exempel när filmer hämtas, skapas eller inte hittas.
- [x] Kontrollera att utvecklingsmiljön visar `Debug`-loggar för MovieAPI:s controllers, utan att sänka loggnivån för hela ramverket i onödan.
- [x] Starta MovieAPI i Development och anropa relevanta endpoints via Swagger eller annan klient.
- [x] Kontrollera i konsolfönstret att debug-meddelandena visas och att loggnivåerna filtreras som förväntat.
- [x] Säkerställ att loggarna inte innehåller känsliga uppgifter eller onödigt stora request-data.

## Utforskning: olika typer av API:er

- [ ] Skapa eller prova en Minimal API-endpoint och anropa den.
- [ ] Prova ett controller-baserat endpoint och jämför struktur och testning med Minimal API.
- [ ] Prova att använda Minimal API och controllers i samma projekt.
- [ ] Undersök hur ett gRPC-endpoint sätts upp och hur det anropas.
- [ ] Undersök hur SignalR kan användas för realtidskommunikation.
- [ ] Jämför när Minimal API, controllers, blandad lösning, gRPC respektive SignalR passar bäst.

## Avslut

- [ ] Sammanfatta vad som ändrades i MovieAPI och vad som observerades i konsolloggen.
- [ ] Notera skillnaderna mellan API-typerna och eventuella frågor att ta vidare.
