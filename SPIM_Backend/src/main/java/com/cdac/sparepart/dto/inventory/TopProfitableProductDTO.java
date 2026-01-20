package com.cdac.sparepart.dto.inventory;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class TopProfitableProductDTO {
    private Long productId;
    private String productName;
    private String categoryName;
    private BigDecimal totalProfit;
}
