package com.cdac.sparepart.dto.inventory;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InventoryFilterRequest {
    @NotBlank
    private String from;
    @NotBlank
    private String to;
}
