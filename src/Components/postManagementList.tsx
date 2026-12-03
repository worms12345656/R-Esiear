import { List, Input, Select } from "antd";
import PostManagementItem from "./postManagementItem";
import { useLayoutEffect, useState } from "react";
import { IPostManagement } from "../../type";
import { LIMIT_DISPLAY_ITEM_PER_PAGE } from "../ultils/constants";
import { useNavigate } from "react-router";
import { City, CityValue, PostStatusValue } from "../ultils/values";
import { getAllRealEstateByUser, getRealEstate } from "../server/realEstate";
import { useSelector } from "../redux/store";
import { getPostInformationByDoc } from "../server/postInformation";
import { getDistrictById } from "../server/district";
import { getWardById } from "../server/ward";
import { getStreetById } from "../server/street";
import { getContractByUser } from "../server/contract";
import { getPost } from "../server/post";
import {
  DocumentReference,
  DocumentSnapshot,
  QueryDocumentSnapshot,
} from "firebase/firestore";

function PostManagementList({
  searchParams,
}: {
  searchParams: URLSearchParams;
}) {
  const { Search } = Input;
  const navigate = useNavigate();
  const [searchList, setSearchList] = useState<IPostManagement[]>([]);
  const [searchBooked, setSearchBooked] = useState<IPostManagement[]>([]);
  const [postData, setPostData] = useState<IPostManagement[] | []>([]);
  const [bookedData, setBookedData] = useState<IPostManagement[] | []>([]);
  const user = useSelector((state) => state.admin.user);
  const params = {
    postStatus: Number(searchParams.get("postStatus")) || undefined,
    searchWord: searchParams.get("searchWord") || "",
    category: searchParams.get("category") || "2",
  };

  const onSelect = (param: string, value: string | number) => {
    if (param === "category") {
      return navigate(
        `/user/post-management?${new URLSearchParams({
          ...params,
          [param]: value,
          postStatus: 2,
        } as any)}`
      );
    }
    navigate(
      `/user/post-management?${new URLSearchParams({
        ...params,
        [param]: value,
      } as any)}`
    );
  };

  const onClear = (param: string) => {
    navigate(
      `/user/post-management?${new URLSearchParams({
        ...params,
        [param]: undefined,
      } as any)}`
    );
  };

  const convertPostData = async (postRef: QueryDocumentSnapshot) => {
    const data = postRef.data();
    const realEstatePost: IPostManagement = {
      id: postRef.id,
      realEstateTitle: data.realEstateTitle,
      realEstateDescription: data.realEstateDescription,
      postStatus: data.postStatus,
      realEstateAddress: "",
      realEstateImage: [],
    };
    const city = CityValue.find(
      (item) => item.value === data.areaProvinceId
    )?.text;
    const district = await getDistrictById(data.areaDistrictId);
    const ward = await getWardById(data.areaWardId);
    const street = await getStreetById(data.areaStreetId);
    realEstatePost.realEstateAddress = `Đường ${street} Phường ${ward}  ${district} ${city}`;
    await getPostInformationByDoc(data.information).then(
      (postInformationDoc) => {
        realEstatePost.realEstateImage =
          postInformationDoc.data()?.realEstateImage;
      }
    );
    if (realEstatePost.realEstateDescription.includes(params.searchWord)) {
      setSearchList((prev) => [...prev, realEstatePost]);
    }
  };

  const convertBookedData = async (postRef: DocumentSnapshot) => {
    const data = postRef.data();
    if (data) {
      const realEstatePost: IPostManagement = {
        id: postRef.id,
        realEstateTitle: data.realEstateTitle,
        realEstateDescription: data.realEstateDescription,
        postStatus: data.postStatus,
        realEstateAddress: "",
        realEstateImage: [],
      };
      const city = CityValue.find(
        (item) => item.value === data.areaProvinceId
      )?.text;
      const district = await getDistrictById(data.areaDistrictId);
      const ward = await getWardById(data.areaWardId);
      const street = await getStreetById(data.areaStreetId);
      realEstatePost.realEstateAddress = `Đường ${street} Phường ${ward}  ${district} ${city}`;
      await getPostInformationByDoc(data.information).then(
        (postInformationDoc) => {
          realEstatePost.realEstateImage =
            postInformationDoc.data()?.realEstateImage;
        }
      );
      if (realEstatePost.realEstateDescription.includes(params.searchWord)) {
        setSearchBooked((prev) => [...prev, realEstatePost]);
      }
    }
  };

  useLayoutEffect(() => {
    if (user && user.id) {
      getAllRealEstateByUser({
        userId: user.id,
      }).then((realEstates) => {
        setSearchList([]);
        realEstates.forEach(async (realEstate) => {
          convertPostData(realEstate);
        });
      });
      setSearchBooked([]);
      getContractByUser({
        userId: user.id,
      }).then((contracts) => {
        contracts.forEach(async (contract) => {
          await getPost(contract.data().postBooked).then((post) =>
            convertBookedData(post)
          );
        });
      });
    }
  }, [params.searchWord, user]);

  useLayoutEffect(() => {
    setPostData(
      searchList.filter((value, index) => {
        const json = JSON.stringify(value);
        if (params.postStatus) {
          return (
            index ===
              searchList.findIndex((obj) => {
                return JSON.stringify(obj) === json;
              }) && value.postStatus === params.postStatus
          );
        }
        return (
          index ===
          searchList.findIndex((obj) => {
            return JSON.stringify(obj) === json;
          })
        );
      })
    );
  }, [searchList, params.postStatus]);

  useLayoutEffect(() => {
    setBookedData(
      searchBooked.filter((value, index) => {
        const json = JSON.stringify(value);
        if (params.postStatus) {
          return (
            index ===
              searchBooked.findIndex((obj) => {
                return JSON.stringify(obj) === json;
              }) && value.postStatus === params.postStatus
          );
        }
        return (
          index ===
          searchBooked.findIndex((obj) => {
            return JSON.stringify(obj) === json;
          })
        );
      })
    );
  }, [searchBooked, params.postStatus]);

  return (
    <>
      <div className="p-4 border-spacing-1 mb-5 flex flex-wrap items-center gap-x-4">
        <Search
          placeholder="Tìm kiếm..."
          allowClear
          enterButton
          size="large"
          onSearch={(e) => {
            onSelect("searchWord", e);
          }}
          className="flex-initial w-2/6"
        />
        <Select
          onSelect={(e) => {
            onSelect("category", e);
          }}
          className="flex-initial w-1/6 h-10"
          value={params.category}
        >
          <Select.Option value={"1"} key={"buy"}>
            Bài Đăng Mua
          </Select.Option>
          <Select.Option value={"2"} key={"sale"}>
            Bài Đăng Bán
          </Select.Option>
        </Select>
        <Select
          onSelect={(e) => {
            onSelect("postStatus", e);
          }}
          className="flex-initial w-1/6 h-10"
          value={params.postStatus}
          allowClear
          onClear={() => {
            onClear("postStatus");
          }}
        >
          {params.category === "2"
            ? PostStatusValue.map((item) => (
                <Select.Option
                  value={item.value}
                  key={`postStatus${item.value}`}
                >
                  {item.text}
                </Select.Option>
              ))
            : PostStatusValue.filter((item) => item.value > 1).map((item) => (
                <Select.Option
                  value={item.value}
                  key={`postStatus${item.value}`}
                >
                  {item.text}
                </Select.Option>
              ))}
        </Select>
      </div>
      <div className="flex flex-row">
        <List
          grid={{
            column: 1,
          }}
          className="w-full"
          dataSource={params.category === "1" ? bookedData : postData}
          renderItem={(item) => (
            <List.Item>
              <PostManagementItem data={item} />
            </List.Item>
          )}
          pagination={{
            current: Number(searchParams.get("page") || 1),
            total:
              params.category === "1" ? bookedData.length : postData.length,
            pageSize: LIMIT_DISPLAY_ITEM_PER_PAGE,
            position: "bottom",
            onChange: (page: number) => {
              navigate(
                `/user/post-management?${new URLSearchParams({
                  page,
                  ...params,
                } as any)}`
              );
            },
          }}
        />
      </div>
    </>
  );
}

export default PostManagementList;
