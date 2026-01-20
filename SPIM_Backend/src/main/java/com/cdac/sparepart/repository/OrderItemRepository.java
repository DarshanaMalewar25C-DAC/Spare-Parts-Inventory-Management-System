package com.cdac.sparepart.repository;

import com.cdac.sparepart.entity.OrderItem;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    @Query("""
        select oi.product.id, sum(oi.quantity)
        from OrderItem oi
        group by oi.product.id
        order by sum(oi.quantity) desc
        """)
    List<Object[]> findTopSoldProducts(Pageable pageable);

    @Query("""
        select oi.product.id,
               sum( (oi.unitPrice - oi.product.purchasePrice) * oi.quantity )
        from OrderItem oi
        group by oi.product.id
        order by sum( (oi.unitPrice - oi.product.purchasePrice) * oi.quantity ) desc
        """)
    List<Object[]> findTopProfitableProducts(Pageable pageable);
}
