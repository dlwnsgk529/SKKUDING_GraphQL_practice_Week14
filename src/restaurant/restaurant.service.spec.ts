import { Test, TestingModule } from '@nestjs/testing';
import { RestaurantService } from './restaurant.service';
import * as fs from 'fs';

jest.mock('fs'); // fs 모듈 전체를 가짜로 대체

describe('RestaurantService', () => {
  let service: RestaurantService;

  // 가짜 데이터, 실제 json 파일 대신
  const mockData = {
    restaurants: [
      { name: '맛집A', address: '경기도 수원시 ㅇ', phone: '010-2134-5678' },
      { name: '맛집B', address: '경기도 수원시 s', phone: '010-1234-5678' }
    ],
  };

  // 각 테스트 실행 전에 호출
  beforeEach(async () => {
    // mockData를 JSON string으로 반환하도록 설정
    (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify(mockData));
    // write은 아무것도 안 하도록 설정
    (fs.writeFileSync as jest.Mock).mockImplementation(() => {});

    // NestJS 모듈 생성
    const module: TestingModule = await Test.createTestingModule({
      providers: [RestaurantService],
    }).compile();

    // Restaurant Service 인스턴스 가져오기
    service = module.get<RestaurantService>(RestaurantService);
  });

  // service 정상적으로 생성됐는지 확인
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getRestaurant', () => {
    it('이름으로 맛집을 찾아야 한다', () => {
      const result = service.getRestaurant('맛집A');
      expect(result).toEqual([mockData.restaurants[0]]);
    });

    it('존재하지 않는 맛집은 빈 배열을 반환해야 한다', () => {
      const result = service.getRestaurant('없는맛집');
      expect(result).toEqual([]);
    });
  });

  describe('addRestaurant', () => {
    it('새 맛집을 추가해야 한다', () => {
      const newRestaurant = { name: '맛집C', address: '서울시 마포구', phone: '010-1111-2222' };
      const result = service.addRestaurant(newRestaurant);
      expect(result).toEqual(newRestaurant);
    });

    it('이미 존재하는 맛집은 null을 반환해야 한다', () => {
      const result = service.addRestaurant(mockData.restaurants[0]);
      expect(result).toBeNull();
    });
  });

  describe('deleteRestaurant', () => {
    it('맛집을 삭제하고 삭제된 항목을 반환해야 한다', () => {
      const result = service.deleteRestaurant('맛집A');
      expect(result).toEqual([mockData.restaurants[0]]);
    });

    it('존재하지 않는 맛집 삭제 시 null을 반환해야 한다', () => {
      const result = service.deleteRestaurant('없는맛집');
      expect(result).toBeNull();
    });
  });

  describe('updateRestaurant', () => {
    it('맛집 정보를 수정하고 수정된 항목을 반환해야 한다', () => {
      const updateData = { name: '맛집A', address: '부산시 해운대구', phone: '010-1234-5678' };
      const result = service.updateRestaurant('맛집A', updateData);
      expect(result?.address).toBe('부산시 해운대구');
    });

    it('존재하지 않는 맛집 수정 시 null을 반환해야 한다', () => {
      const result = service.updateRestaurant('없는맛집', { name: 'x', address: 'x', phone: 'x' });
      expect(result).toBeNull();
    });
  });

  describe('getRestaurantPage', () => {
    it('limit 개수만큼 반환해야 한다', () => {
      const result = service.getRestaurantPage(1);
      expect(result).toEqual([mockData.restaurants[0]]);
    });

    it('limit이 전체 개수보다 크면 전체를 반환해야 한다', () => {
      const result = service.getRestaurantPage(999);
      expect(result).toEqual(mockData.restaurants);
    });
  });
});
