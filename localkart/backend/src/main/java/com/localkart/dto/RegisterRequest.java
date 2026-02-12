package main.java.com.localkart.dto;
import lombok.*;

@Data
public class RegisterRequest {
  private String name;
  private String email;
  private String password;
  private String phone;
  private String role;
}
