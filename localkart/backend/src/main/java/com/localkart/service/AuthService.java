import main.java.com.localkart.dto.LoginRequest;
import main.java.com.localkart.util.JwtUtil;

@Service
@RequiredArgsConstructor
public class AuthService {
  private final UserRepository userRepo;
  private final PasswordEncoder encoder;
  private final JwtUtil jwt;

  public String register(RegisterRequest req){
    if(userRepo.findByEmail(req.getEmail()).isPresent()) throw new RuntimeException("Email exists");
    User user = new User();
    user.setName(req.getName()); user.setEmail(req.getEmail());
    user.setPasswordHash(encoder.encode(req.getPassword()));
    user.setPhone(req.getPhone()); user.setRole(req.getRole()==null?"CUSTOMER":req.getRole());
    userRepo.save(user);
    return "registered";
  }

  public String login(LoginRequest req){
    User u = userRepo.findByEmail(req.getEmail()).orElseThrow(()->new RuntimeException("Bad creds"));
    if(!encoder.matches(req.getPassword(), u.getPasswordHash())) throw new RuntimeException("Bad creds");
    return jwt.generateToken(u.getEmail());
  }
}
