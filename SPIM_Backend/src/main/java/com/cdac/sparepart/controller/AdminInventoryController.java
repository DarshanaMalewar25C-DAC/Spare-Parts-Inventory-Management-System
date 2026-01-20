package com.cdac.sparepart.controller;

import com.cdac.sparepart.dto.inventory.InventoryDashboardDTO;
import com.cdac.sparepart.dto.inventory.InventoryFilterRequest;
import com.cdac.sparepart.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@RestController
@RequestMapping("/api/admin/inventory")
@RequiredArgsConstructor
@CrossOrigin
public class AdminInventoryController {

    private final InventoryService inventoryService;

    @GetMapping("/today")
    @PreAuthorize("hasRole('ADMIN')")
    public InventoryDashboardDTO today() {
        return inventoryService.getTodayDashboard();
    }

    @PostMapping("/filter")
    @PreAuthorize("hasRole('ADMIN')")
    public InventoryDashboardDTO filter(@Valid @RequestBody InventoryFilterRequest req) {
        LocalDate from = LocalDate.parse(req.getFrom());
        LocalDate to = LocalDate.parse(req.getTo());
        LocalDateTime fromDt = from.atStartOfDay();
        LocalDateTime toDt = to.atTime(LocalTime.MAX);
        return inventoryService.getDashboardForRange(fromDt, toDt);
    }

    @GetMapping("/export")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<byte[]> export(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {

        var dashboard = inventoryService.getDashboardForRange(
                from.atStartOfDay(), to.atTime(LocalTime.MAX));

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (PrintWriter writer = new PrintWriter(baos, true, StandardCharsets.UTF_8)) {
            writer.println("Metric,Value");
            writer.println("Total Orders," + dashboard.getTotalOrders());
            writer.println("Current Orders," + dashboard.getCurrentOrdersCount());
            writer.println("Total Revenue," + dashboard.getTotalRevenue());
            writer.println("Total Profit," + dashboard.getTotalProfit());
        }

        byte[] bytes = baos.toByteArray();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(new MediaType("text", "csv", StandardCharsets.UTF_8));
        headers.set(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=inventory-report.csv");

        return ResponseEntity.ok().headers(headers).body(bytes);
    }
}
