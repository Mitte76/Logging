# Övning: loggning och API-typer i ASP.NET Core

I den här övningen används MovieAPI för att prova loggning och olika sätt att skapa API:er. Lösningen innehåller även ett separat gRPC-projekt.

## Projekt

- **MovieApi** – ett controller-baserat API för filmer, med Minimal API-endpoints i samma projekt och debug-loggning i `MoviesController`.
- **GrpcTest** – ett gRPC-projekt med exempel på tjänsterna `Greeter` och `OwnTest`.
- **SignalRTest** – ett SignalR-projekt med en enkel chatt där meddelanden skickas till alla anslutna klienter.

Projekten använder .NET 10. Föreläsningsunderlag och [tasklistan](Dokument/Tasklista%20-%20API-övning.md) finns i mappen `Dokument`.

## MovieAPI: controllers, Minimal API och loggning

### Kom igång

För MovieAPI behövs .NET 10 SDK och SQL Server eller SQL Server LocalDB. Standardanslutningen `DefaultConnection` i `MovieApi\appsettings.json` använder LocalDB och databasen `MovieDbLogging`. Anpassa anslutningssträngen efter din miljö och förvara eventuella hemligheter i exempelvis user secrets.

Databasen måste vara uppdaterad innan appen startas: migrationer körs inte automatiskt, men appen lägger in exempeldata vid uppstart. Med EF Core CLI-verktyget `dotnet-ef` installerat kan du köra följande från lösningens rotmapp:

```powershell
dotnet ef database update --project MovieApi\MovieApi.csproj --startup-project MovieApi\MovieApi.csproj
dotnet run --project MovieApi\MovieApi.csproj --launch-profile https
```

HTTPS-profilen använder `https://localhost:7228`. Swagger UI finns på `https://localhost:7228/swagger` i Development. Om utvecklingscertifikatet inte är betrott kan du köra `dotnet dev-certs https --trust`.

### Prova endpointsen

MovieAPI kombinerar controllers och Minimal API i samma applikation:

| Typ | Exempel | Resultat |
| --- | --- | --- |
| Controller | `GET /api/movies` | Hämtar filmer från databasen. |
| Minimal API | `GET /minimalApi` | Returnerar `Testar Minimal API`. |
| Minimal API | `GET /minimalApi/Anna` | Returnerar `Anna testar MinimalAPI`. |

Minimal API-endpointsen är definierade direkt i `MovieApi\Program.cs`. Controller-endpointsen finns bland annat i `MovieApi\Controllers\MoviesController.cs`.

### Studera loggningen

`MoviesController` använder `ILogger<MoviesController>` och skriver strukturerade `LogDebug`-meddelanden vid bland annat hämtning och ändring av filmer. I `appsettings.Development.json` är `MovieApi.Controllers` satt till `Debug`, medan grundnivån är `Information` och `Microsoft.AspNetCore` är satt till `Warning`.

Starta MovieAPI i Development och anropa exempelvis `GET /api/movies`. I konsolen visas då meddelanden om att filmer hämtas och hur många som hittades. Debug-loggning för controllers är inte aktiverad i grundkonfigurationen för andra miljöer.

## GrpcTest: kontrakt och tjänster

Starta gRPC-projektet separat från lösningens rotmapp:

```powershell
dotnet run --project GrpcTest\GrpcTest.csproj --launch-profile https
```

HTTPS-profilen använder `https://localhost:7031`. Tjänsterna registreras i `GrpcTest\Program.cs`. Kontrakten finns i `GrpcTest\Protos`, och implementationerna finns i `GrpcTest\Services`.

### Testa OwnTest i Postman

1. Skapa ett nytt gRPC-anrop i Postman till `https://localhost:7031`.
2. Importera `GrpcTest\Protos\own_test.proto` och välj metoden `OwnTest → SaySomething`.
3. Skicka följande meddelande:

   ```json
   {
     "name": "Anna",
     "age": 25
   }
   ```

4. Svaret innehåller `"message": "Hello Anna You are 25 years old"`.

`.proto`-filen beskriver tjänsten och dess meddelanden; `OwnTestService` implementerar metoden i C#. gRPC-metoderna anropas med en gRPC-klient, till exempel Postman.

## När passar de olika API-typerna?

| Typ | Passar bäst när… | Exempel från övningen |
| --- | --- | --- |
| **Minimal API** | API:t är litet och du vill definiera endpoints enkelt och direkt. | `/minimalApi` och `/minimalApi/{name}` i MovieAPI. |
| **Controllers** | API:t har många endpoints eller mer logik som behöver organiseras i separata controllers. | `MoviesController` och övriga controllers i MovieAPI. |
| **Blandad lösning** | Du vill kombinera enkla Minimal API-endpoints med strukturen hos controllers i samma app. | MovieAPI använder båda stilarna. Det är en kombination, inte en separat API-teknik. |
| **gRPC** | Tjänster behöver kommunicera effektivt med ett tydligt kontrakt, ofta mellan backend-system. | `OwnTest` använder kontraktet i `own_test.proto`. |
| **SignalR** | Servern behöver skicka uppdateringar till klienter direkt, till exempel för chatt eller notifieringar. | SignalRTest skickar chattmeddelanden till alla anslutna klienter. SignalR kompletterar ofta ett vanligt API. |

Tumregel: använd HTTP-endpoints för vanliga förfrågningar, gRPC för effektiv tjänst-till-tjänst-kommunikation och SignalR för realtidsuppdateringar. Ett projekt kan kombinera flera tekniker utifrån vad klienterna behöver.

Aktuell status och övriga arbetsmoment finns i [tasklistan](Dokument/Tasklista%20-%20API-övning.md).

