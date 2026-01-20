package com.cdac.sparepart.dto.product;

import com.cdac.sparepart.entity.enums.ProductStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class ProductResponse {
    private Long id;
    private String imageUrl;
    private String name;
    private String description;
    private String categoryName;
    private String supplierName;
    private Integer availableQuantity;
    private Integer suppliedQuantity;
    private BigDecimal purchasePrice;
    private BigDecimal sellingPrice;
    private BigDecimal profitPerUnit;
    private ProductStatus status;
}
