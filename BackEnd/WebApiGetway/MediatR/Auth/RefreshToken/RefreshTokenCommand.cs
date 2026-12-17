using AuthService.Protos;
using MediatR;
using WebApiGetway.Models.Auth;

namespace WebApiGetway.MediatR.Auth.RefreshToken
{
    public record RefreshTokenCommand(RefreshTokenHttpRequest Request) : IRequest<RefreshTokenReply>;

    public class RefreshTokenHandler : IRequestHandler<RefreshTokenCommand, RefreshTokenReply>
    {
        private readonly AuthService.Protos.Auth.AuthClient _authClient;

        public RefreshTokenHandler(AuthService.Protos.Auth.AuthClient authClient)
        {
            _authClient = authClient;
        }

        public async Task<RefreshTokenReply> Handle(RefreshTokenCommand command, CancellationToken cancellationToken)
        {
            return await _authClient.RefreshTokenAsync(new RefreshTokenRequest
            {
                RefreshToken = command.Request.RefreshToken ?? string.Empty
            }, cancellationToken: cancellationToken);
        }
    }
}
