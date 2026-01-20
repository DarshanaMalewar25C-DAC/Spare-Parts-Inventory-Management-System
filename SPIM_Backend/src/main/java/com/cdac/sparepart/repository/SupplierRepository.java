package com.cdac.sparepart.repository;

import com.cdac.sparepart.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {}
