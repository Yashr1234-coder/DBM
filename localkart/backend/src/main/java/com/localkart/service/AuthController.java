import java.util.Map;

import main.java.com.localkart.dto.LoginRequest;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
  private final AuthService authService;
  @PostMapping("/register") public ResponseEntity<?> register(@RequestBody RegisterRequest r){ return ResponseEntity.ok(authService.register(r)); }
  @PostMapping("/login") public ResponseEntity<?> login(@RequestBody LoginRequest r){ return ResponseEntity.ok(Map.of("token", authService.login(r))); }
}
