package com.cdac.sparepart.dto.inventory;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TopSoldProductDTO {
    private Long productId;
    private String productName;
    private String categoryName;
    private Long quantitySold;
}
