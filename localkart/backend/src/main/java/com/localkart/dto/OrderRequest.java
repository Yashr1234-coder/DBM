import java.util.List;

@Data
public class OrderRequest {
  private Long shopId;
  private List<Item> items;
  @Data public static class Item { private Long productId; private Integer qty; }
}
