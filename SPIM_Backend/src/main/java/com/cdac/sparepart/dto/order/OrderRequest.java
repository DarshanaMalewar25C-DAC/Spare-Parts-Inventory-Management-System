package com.cdac.sparepart.dto.order;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {

    @NotNull
    private List<OrderItemRequest> items;

    @NotBlank
    private String customerName;

    @NotBlank
    private String customerMobile;
}
