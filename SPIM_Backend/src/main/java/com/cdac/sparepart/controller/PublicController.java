package com.cdac.sparepart.controller;

import com.cdac.sparepart.dto.category.CategoryResponse;
import com.cdac.sparepart.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@CrossOrigin
public class PublicController {

    private final CategoryService categoryService;

    @GetMapping("/categories")
    public List<CategoryResponse> categories() {
        return categoryService.findAll();
    }
}
