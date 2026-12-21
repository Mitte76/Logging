using Grpc.Core;

namespace GrpcTest.Services
{
    public class OwnTestService(ILogger<OwnTestService> logger) : OwnTest.OwnTestBase
    {
        //public override Task<HelloReply> SayHello(HelloRequest request, ServerCallContext context)
        public override Task<OwnReply> SaySomething(OwnRequest request, ServerCallContext context)
        {
            logger.LogInformation("The message is received from {Name}", request.Name);

            return Task.FromResult(new OwnReply
            {
                Message = "Hello " + request.Name + " You are " + request.Age + " years old"
            });

        }
    }
}
