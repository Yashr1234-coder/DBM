@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
  private final OrderService orderService;
  @PostMapping public ResponseEntity<?> placeOrder(@RequestBody OrderRequest req, @RequestHeader("Authorization") String auth) {
    // extract user from token in JwtUtil -> find user -> call service
    Order o = orderService.placeOrder(req, user);
    return ResponseEntity.status(201).body(o);
  }
  @GetMapping("/{id}") public ResponseEntity<?> getOrder(@PathVariable Long id) { return ResponseEntity.ok(orderService.findById(id)); }
  @PutMapping("/{id}/status") public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status){ return ResponseEntity.ok(orderService.updateStatus(id, status)); }
}
